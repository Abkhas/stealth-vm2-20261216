// Playfield composition: floor, patrol dots, cones, props, actors, floaters.
SL.drawPlayfield = function (ctx, g) {
  ctx.save();
  ctx.translate(SL.PF.x, SL.PF.y);
  ctx.beginPath(); ctx.rect(0, 0, SL.PF.w, SL.PF.h); ctx.clip();
  SL.drawFloor(ctx, g);
  SL.drawAwningStripes(ctx, g);
  for (const w of g.wardens) SL.drawPatrolDots(ctx, w);
  for (const w of g.wardens) SL.drawCone(ctx, g, w);
  SL.drawProps(ctx, g);
  SL.drawNoiseRing(ctx, g);
  for (const w of g.wardens) SL.drawWarden(ctx, g, w);
  SL.drawPlayer(ctx, g);
  SL.drawGlint(ctx, g);
  SL.drawMotes(ctx, g);
  SL.drawFloaters(ctx, g);
  if (g.flash > 0) { ctx.fillStyle = "rgba(163,59,46," + (g.flash * 0.35) + ")"; ctx.fillRect(0, 0, 736, 500); }
  ctx.restore();
  ctx.strokeStyle = SL.THEME.ink; ctx.lineWidth = 2.5;
  ctx.strokeRect(SL.PF.x, SL.PF.y, SL.PF.w, SL.PF.h);
};
