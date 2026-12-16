// Circle-vs-planter collision with axis separation so you slide along beds.
SL.collide = function (level, p, radius) {
  p.x = SL.clamp(p.x, radius, SL.PF.w - radius);
  p.y = SL.clamp(p.y, radius, SL.PF.h - radius);
  for (const w of level.walls) {
    const nx = SL.clamp(p.x, w.x, w.x + w.w);
    const ny = SL.clamp(p.y, w.y, w.y + w.h);
    const dx = p.x - nx, dy = p.y - ny;
    const d2 = dx * dx + dy * dy;
    if (d2 < radius * radius) {
      if (d2 < 0.001) { p.y = w.y - radius; continue; }
      const d = Math.sqrt(d2);
      p.x = nx + dx / d * radius;
      p.y = ny + dy / d * radius;
    }
  }
};
SL.pointBlocked = function (level, p) {
  for (const w of level.walls) if (SL.inRect(p, w)) return true;
  return false;
};
