// Right rail: banner, seal-vs-carry, shade bank, roster, legend, timers, rounds.
SL.drawRail = function (ctx, g) {
  const x = 764, w = 244, p = g.player;
  SL.panel(ctx, x, 64, w, 500, SL.THEME.panel);
  const banner = SL.bannerState(g);
  const hot = banner.title.indexOf("HUNTING") === 0 || banner.title.indexOf("NEAR") === 0;
  SL.text(ctx, banner.title, x + 12, 92, 19, hot ? SL.THEME.red : SL.THEME.green, true);
  SL.text(ctx, banner.sub, x + 12, 110, 11.5, "#5b6b4a", false);
  ctx.strokeStyle = SL.THEME.line; ctx.beginPath(); ctx.moveTo(x + 12, 120); ctx.lineTo(x + w - 12, 120); ctx.stroke();
  // Seal vs carry, priced with the loss.
  SL.text(ctx, "SEAL vs CARRY", x + 12, 140, 12, "#8a7a52", true);
  SL.text(ctx, "SEAL " + SL.money(p.sealed + p.carried), x + 12, 162, 18, SL.THEME.teal, true);
  SL.text(ctx, "CARRY " + SL.money(p.carried) + " x" + SL.carryMultiplier(p.carriedItems).toFixed(2), x + w - 12, 162, 15, "#8a5a12", true, "right");
  SL.text(ctx, "safe forever", x + 12, 178, 11, "#5b6b4a", false);
  SL.text(ctx, "= " + SL.money(SL.carryValue(p)) + " · heat +" + (p.carriedItems * 4) + "%", x + w - 12, 178, 11.5, "#8a5a12", true, "right");
  SL.text(ctx, "caught drops " + SL.money(SL.carryValue(p)), x + w - 12, 192, 11, SL.THEME.red, true, "right");
  ctx.beginPath(); ctx.moveTo(x + 12, 202); ctx.lineTo(x + w - 12, 202); ctx.stroke();
  // Shade bank: the spendable resource.
  SL.text(ctx, "SHADE BANK", x + 12, 222, 12, "#8a7a52", true);
  SL.text(ctx, p.shadeVeil > 0 ? "VEILED " + p.shadeVeil.toFixed(1) + "s" : p.shadeBank.toFixed(1) + "s banked",
    x + w - 12, 222, 15, SL.THEME.teal, true, "right");
  SL.meter(ctx, x + 12, 230, w - 24, p.shadeBank / SL.SHADE_MAX, SL.THEME.teal);
  SL.text(ctx, "stand in shade to bank · Space spends it", x + 12, 254, 11, "#5b6b4a", false);
  SL.text(ctx, SL.lightLabel(p.exposure), x + 12, 272, 13, p.exposure > 0.9 ? "#8a5a12" : SL.THEME.teal, true);
  SL.text(ctx, SL.footfallLabel(g), x + w - 12, 272, 13,
    SL.footfallLabel(g) === "CLATTER" ? SL.THEME.red : SL.THEME.green, true, "right");
  ctx.beginPath(); ctx.moveTo(x + 12, 282); ctx.lineTo(x + w - 12, 282); ctx.stroke();
  // Roster with suspicion %.
  SL.text(ctx, "WARDENS " + g.wardens.length + " · learn their rounds", x + 12, 302, 12, "#8a7a52", true);
  let ry = 322;
  for (const row of SL.rosterRows(g)) {
    SL.text(ctx, row.name, x + 12, ry, 13.5, SL.THEME.ink, true);
    SL.text(ctx, row.label, x + w - 12, ry, 12.5, row.hot ? SL.THEME.red : "#5b6b4a", row.hot, "right");
    ry += 17;
  }
  ctx.beginPath(); ctx.moveTo(x + 12, ry + 2); ctx.lineTo(x + w - 12, ry + 2); ctx.stroke();
  const ly = ry + 22;
  SL.text(ctx, "IN THE GLASSHOUSE", x + 12, ly, 12, "#8a7a52", true);
  const legend = ["warden + cone: stay out", "planter: hide behind it",
    "teal shade: bank seconds", "gold sun: seen fast, pods glint"];
  legend.forEach(function (s, i) { SL.text(ctx, "· " + s, x + 12, ly + 17 + i * 15, 11.5, "#3d4a34", false); });
  const ty = ly + 17 + legend.length * 15 + 6;
  SL.text(ctx, "Sprinklers " + SL.sprinklerLabel(g), x + 12, ty, 12, "#3a6b8a", true);
  SL.text(ctx, "Noon bell in " + SL.fmtTime(g.bellIn) + " · " + SL.sunPhase(g.t), x + 12, ty + 16, 11.5, "#5b6b4a", false);
  SL.text(ctx, "ROUNDS " + (g.roundIdx + 1) + " / 8 · " + SL.TOTAL_WARDENS + " wardens", x + 12, 536, 13, SL.THEME.ink, true);
  SL.drawRoundsMini(ctx, g, x + 22, 553);
};
