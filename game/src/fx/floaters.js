// Floating price/event text over the playfield.
SL.addFloater = function (g, x, y, str, color) {
  g.floaters.push({ x: x, y: y, str: str, color: color || SL.THEME.ink, t: 2.4 });
  if (g.floaters.length > 7) g.floaters.shift();
};
SL.stepFloaters = function (g, dt) {
  for (const f of g.floaters) { f.t -= dt; f.y -= dt * 13; }
  g.floaters = g.floaters.filter(function (f) { return f.t > 0; });
};
SL.drawFloaters = function (ctx, g) {
  for (const f of g.floaters) {
    ctx.globalAlpha = SL.clamp(f.t / 1.2, 0, 1);
    ctx.font = SL.font(14, true);
    const w = ctx.measureText(f.str).width;
    ctx.fillStyle = "rgba(255,248,226,0.94)";
    ctx.beginPath(); ctx.roundRect(f.x - w / 2 - 7, f.y - 15, w + 14, 21, 6); ctx.fill();
    SL.text(ctx, f.str, f.x, f.y, 14, f.color, true, "center");
    ctx.globalAlpha = 1;
  }
};
