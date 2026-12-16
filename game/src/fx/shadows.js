// Long noon shadows: every actor throws one, so facing reads at a glance.
SL.drawActorShadow = function (ctx, x, y, angle) {
  ctx.fillStyle = "rgba(23,48,31,0.28)";
  ctx.beginPath();
  ctx.ellipse(x + Math.cos(angle + 2.4) * 13, y + Math.sin(angle + 2.4) * 7 + 8, 15, 5.5, 0.5, 0, 7);
  ctx.fill();
};
SL.drawAwningStripes = function (ctx, g) {
  ctx.fillStyle = "rgba(255,248,226,0.20)";
  for (const s of SL.shadeDrift(g.level, g.t)) {
    for (let x = s.x + 10; x < s.x + s.w; x += 30) ctx.fillRect(x, s.y, 12, s.h);
  }
};
