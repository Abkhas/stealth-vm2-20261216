// Vision cones clipped by planter cover; hot wardens burn terracotta.
SL.drawCone = function (ctx, g, w) {
  const hot = w.suspicion >= 40;
  ctx.fillStyle = hot ? SL.THEME.coneHot : SL.THEME.coneCalm;
  ctx.beginPath();
  ctx.moveTo(w.x, w.y);
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const a = w.angle - w.coneHalf + (2 * w.coneHalf * i) / steps;
    const d = SL.coneReach(g.level, w, a, w.coneRange);
    ctx.lineTo(w.x + Math.cos(a) * d, w.y + Math.sin(a) * d);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hot ? "rgba(163,59,46,0.55)" : "rgba(184,132,10,0.4)";
  ctx.lineWidth = 1; ctx.stroke();
};
SL.drawPatrolDots = function (ctx, w) {
  ctx.fillStyle = "rgba(23,48,31,0.55)";
  for (let i = 0; i < w.pts.length; i++) {
    const a = w.pts[i], b = w.pts[(i + 1) % w.pts.length];
    const n = Math.floor(SL.dist(a, b) / 17);
    for (let j = 1; j < n; j++) {
      ctx.beginPath();
      ctx.arc(SL.lerp(a.x, b.x, j / n), SL.lerp(a.y, b.y, j / n), 1.8, 0, 7);
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(a.x, a.y, 8, 0, 7);
    ctx.fillStyle = "rgba(255,248,226,0.92)"; ctx.fill();
    ctx.strokeStyle = "rgba(23,48,31,0.6)"; ctx.stroke();
    SL.text(ctx, String(i + 1), a.x, a.y + 3.5, 10, SL.THEME.ink, true, "center");
    ctx.fillStyle = "rgba(23,48,31,0.55)";
  }
};
