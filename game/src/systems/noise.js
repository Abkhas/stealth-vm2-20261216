// Footfall noise: a ring wardens can hear. Gravel + sun is the loudest route.
SL.stepNoise = function (g, dt) {
  const p = g.player;
  p.surface = SL.surfaceAt(g.level, p);
  g.noiseR = p.moving ? SL.noiseRadius(p.surface, p.sneaking, g.sprinklerOn) : 0;
  if (!p.moving) return;
  p.stepT -= dt;
  if (p.stepT <= 0) { p.stepT = p.sneaking ? 0.55 : 0.34; SL.sfxStep(g.noiseR > 70); }
  for (const w of g.wardens) {
    if (SL.dist(w, p) < g.noiseR && w.state === "ON ROUNDS") {
      w.suspicion = SL.clamp(w.suspicion + dt * 16, 0, 100);
      if (w.suspicion >= 34) { w.state = "SEARCHING"; w.lastSeen = { x: p.x, y: p.y }; SL.bark(w, "curious"); }
    }
  }
};
SL.footfallLabel = function (g) {
  if (!g.player.moving) return "STILL";
  if (g.sprinklerOn) return "MASKED";
  return g.player.surface ? g.player.surface.label : "SOFT";
};
