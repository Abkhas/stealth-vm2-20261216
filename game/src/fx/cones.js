// Vision cones clipped by planter cover. Pale fill + a hard edge line so
// overlapping cones stay readable instead of muddying into one wash;
// hot wardens burn terracotta with a red edge.
SL.drawCone = function (ctx, g, w) {
  const hot = w.suspicion >= 40;
  const steps = 18;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = w.angle - w.coneHalf + (2 * w.coneHalf * i) / steps;
    const d = SL.coneReach(g.level, w, a, w.coneRange);
    pts.push([w.x + Math.cos(a) * d, w.y + Math.sin(a) * d]);
  }
  ctx.fillStyle = hot ? SL.THEME.coneHot : SL.THEME.coneCalm;
  ctx.beginPath();
  ctx.moveTo(w.x, w.y);
  for (const pt of pts) ctx.lineTo(pt[0], pt[1]);
  ctx.closePath(); ctx.fill();
  // Edge rays + arc: the boundary is the information, draw it bold.
  ctx.strokeStyle = hot ? "rgba(163,59,46,0.9)" : "rgba(160,105,5,0.75)";
  ctx.lineWidth = hot ? 2.6 : 2;
  ctx.beginPath();
  ctx.moveTo(w.x, w.y); ctx.lineTo(pts[0][0], pts[0][1]);
  ctx.moveTo(w.x, w.y); ctx.lineTo(pts[steps][0], pts[steps][1]);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const pt of pts) ctx.lineTo(pt[0], pt[1]);
  ctx.stroke();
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
