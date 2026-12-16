// Detection: cone + range + line of sight, scaled by sun exposure and glint.
// Shade nearly hides you; full sun with a full satchel is seen fast.
SL.seesPlayer = function (g, w) {
  const p = g.player, d = SL.dist(w, p);
  if (d > w.coneRange) return 0;
  const diff = Math.abs(SL.angleDiff(SL.angleTo(w, p), w.angle));
  if (diff > w.coneHalf && d > 34) return 0;
  if (!SL.lineOfSight(g.level, w, p)) return 0;
  let rate = 26 * (1 - d / (w.coneRange * 1.25));
  rate *= 0.12 + p.exposure * 1.25;              // shade 0.12x, sun 1.37x
  rate *= SL.glintFactor(p); // pods glint in sun
  if (p.sneaking) rate *= 0.62;
  if (p.shadeVeil > 0) rate *= 0.16;             // spent shade wraps you
  if (!p.moving) rate *= 0.55;
  return Math.max(0, rate);
};
SL.stepDetection = function (g, dt) {
  const p = g.player;
  for (const w of g.wardens) {
    const rate = SL.seesPlayer(g, w);
    if (rate > 0) {
      const before = w.suspicion;
      w.suspicion = SL.clamp(w.suspicion + rate * dt * 2.4, 0, 100);
      w.lastSeen = { x: p.x, y: p.y };
      if (before < 40 && w.suspicion >= 40) { w.state = "SEARCHING"; SL.bark(w, "curious"); g.nearMiss = w; g.nearMissT = 3; SL.sfxNearMiss(); }
      if (w.suspicion >= 78 && w.state !== "HUNTING") { w.state = "HUNTING"; SL.bark(w, "hunting"); SL.addHeat(g, 6, w.name + " is hunting"); }
      else if (w.suspicion >= 40 && w.state === "ON ROUNDS") w.state = "SEARCHING";
    } else {
      const decay = SL.forgetRate(g, w); // shade forgives twice as fast
      w.suspicion = SL.clamp(w.suspicion - decay * dt, 0, 100);
      if (w.suspicion < 18 && (w.state === "SEARCHING" || w.state === "HUNTING")) {
        if (w.state === "HUNTING") SL.bark(w, "lost");
        w.state = "ON ROUNDS"; w.lastSeen = null;
        g.recovered = w; g.recoveredT = 3;
      }
    }
    if (w.suspicion >= 100 && SL.dist(w, p) < 30) SL.caught(g, w);
  }
};
