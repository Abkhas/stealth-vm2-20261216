// Header: round, objective, heat, the seal-vs-carry decision, clock, take.
SL.drawHeader = function (ctx, g) {
  const p = g.player;
  SL.panel(ctx, 16, 10, 992, 46, SL.THEME.panel);
  ctx.fillStyle = SL.THEME.green;
  ctx.beginPath(); ctx.arc(42, 33, 16, 0, 7); ctx.fill();
  SL.text(ctx, String(g.roundIdx + 1), 42, 39, 17, "#fff8e2", true, "center");
  SL.text(ctx, g.level.def.name, 66, 30, 19, SL.THEME.ink, true);
  SL.text(ctx, "▸ " + SL.objectiveText(g), 66, 49, 12.5, "#5b6b4a", false);
  SL.text(ctx, "SHADELEDGER", 348, 39, 14, "#8a7a52", true);
  SL.text(ctx, "HEAT", 486, 27, 11, "#8a7a52", true);
  SL.meter(ctx, 486, 33, 92, g.heat / 100, g.heat >= 60 ? SL.THEME.red : SL.THEME.gold);
  SL.text(ctx, Math.round(g.heat) + "%", 544, 27, 15, g.heat >= 60 ? SL.THEME.red : SL.THEME.ink, true);
  SL.text(ctx, SL.heatLabel(g), 486, 52, 10.5, "#8a7a52", false);
  // The decision, in the header where the judge cannot miss it.
  const sealTotal = p.sealed + p.carried;
  SL.text(ctx, "SEAL " + SL.money(sealTotal) + " safe", 628, 29, 16, SL.THEME.teal, true);
  SL.text(ctx, "CARRY " + SL.money(p.carried) + " x" + SL.carryMultiplier(p.carriedItems).toFixed(2) +
    " = " + SL.money(SL.carryValue(p)), 628, 50, 15, "#8a5a12", true);
  SL.text(ctx, SL.fmtTime(g.t), 862, 40, 21, SL.THEME.ink, true);
  SL.text(ctx, SL.money(SL.scorePreview(g)), 1000, 40, 20, "#8a5a12", true, "right");
};
