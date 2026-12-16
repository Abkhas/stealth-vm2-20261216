// Warden brain: walk the round, pause at waypoints, investigate last-seen,
// then give up and return — a near miss is recoverable, never a restart.
SL.stepWarden = function (g, w, dt) {
  let target = null, speed = w.speed;
  if (w.state === "LURED" && w.lure) {
    target = w.lure; speed = 72;
    if (SL.dist(w, target) < 16) { w.pauseT += dt; if (w.pauseT > 2.2) { w.lure = null; w.state = "ON ROUNDS"; w.pauseT = 0; } }
  } else if ((w.state === "HUNTING" || w.state === "SEARCHING") && w.lastSeen) {
    target = w.lastSeen; speed = w.state === "HUNTING" ? 86 : 64;
    if (SL.dist(w, target) < 20) {
      w.searchT += dt;
      w.angle += Math.sin(g.t * 2.1 + w.x) * dt * 1.6;
      if (w.searchT > 3.2) { w.state = "ON ROUNDS"; w.lastSeen = null; w.searchT = 0; }
      return;
    }
  } else {
    target = w.pts[w.wp];
    if (SL.dist(w, target) < 12) {
      w.pauseT += dt;
      w.angle += Math.sin(g.t * 0.9 + w.wp * 1.7) * dt * 0.7;
      if (w.pauseT > 1.15) { w.pauseT = 0; w.wp = (w.wp + 1) % w.pts.length; }
      return;
    }
  }
  if (!target) return;
  const a = SL.angleTo(w, target);
  w.angle += SL.clamp(SL.angleDiff(a, w.angle), -dt * 3.2, dt * 3.2);
  w.x += Math.cos(w.angle) * speed * dt;
  w.y += Math.sin(w.angle) * speed * dt;
  SL.collide(g.level, w, w.r);
};
