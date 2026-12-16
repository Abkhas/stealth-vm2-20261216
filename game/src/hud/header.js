// Header: the headline mechanic giant, round/objective left, heat/clock/take right.
// The priced seal-vs-carry decision lives big in the rail + footer line.
SL.drawHeader = function (ctx, g) {
  SL.panel(ctx, 16, 8, 992, 50, SL.THEME.panel);
  ctx.fillStyle = SL.THEME.green;
  ctx.beginPath(); ctx.arc(40, 33, 17, 0, 7); ctx.fill();
  SL.text(ctx, String(g.roundIdx + 1), 40, 40, 19, "#fff8e2", true, "center");
  SL.text(ctx, g.level.def.name, 64, 30, 18, SL.THEME.ink, true);
  SL.text(ctx, "▸ " + SL.objectiveText(g), 64, 50, 12.5, "#5b6b4a", false);
  // Headline mechanic, legible at thumbnail size: shade is the currency.
  SL.text(ctx, "SHADE IS MONEY.", 512, 35, 37, SL.THEME.teal, true, "center");
  SL.text(ctx, "bank shadow · spend it to cross the sun", 512, 53, 13.5, "#8a5a12", true, "center");
  // Heat, clock, take — big numerals, no microtext.
  SL.text(ctx, "HEAT " + Math.round(g.heat) + "%", 716, 32, 19,
    g.heat >= 60 ? SL.THEME.red : SL.THEME.ink, true);
  SL.meter(ctx, 716, 40, 104, g.heat / 100, g.heat >= 60 ? SL.THEME.red : SL.THEME.gold);
  SL.text(ctx, SL.fmtTime(g.t), 846, 42, 24, SL.THEME.ink, true);
  SL.text(ctx, SL.money(SL.scorePreview(g)), 1000, 42, 24, "#8a5a12", true, "right");
};
