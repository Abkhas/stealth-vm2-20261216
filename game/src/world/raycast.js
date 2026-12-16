// Sight lines: sampled ray against planter beds. Cover breaks a cone honestly.
SL.lineOfSight = function (level, a, b) {
  const steps = Math.max(4, Math.floor(SL.dist(a, b) / 9));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const p = { x: SL.lerp(a.x, b.x, t), y: SL.lerp(a.y, b.y, t) };
    if (SL.pointBlocked(level, p)) return false;
  }
  return true;
};
// How far a cone reaches before a planter cuts it, for drawing clipped cones.
SL.coneReach = function (level, from, angle, maxDist) {
  for (let d = 14; d < maxDist; d += 10) {
    const p = { x: from.x + Math.cos(angle) * d, y: from.y + Math.sin(angle) * d };
    if (p.x < 0 || p.y < 0 || p.x > SL.PF.w || p.y > SL.PF.h) return d;
    if (SL.pointBlocked(level, p)) return d;
  }
  return maxDist;
};
