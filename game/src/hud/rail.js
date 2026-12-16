// Right rail: banner, seal-vs-carry priced big, shade bank, roster, rounds.
// Microtext cut: every line here must read at half size or it does not ship.
// Vertical budget is fixed so the rounds foot never collides with timers.
SL.drawRail = function (ctx, g) {
  const x = 764, w = 244, p = g.player;
  SL.panel(ctx, x, 64, w, 500, SL.THEME.panel);
  const banner = SL.bannerState(g);
  const hot = banner.title.indexOf("HUNTING") === 0 || banner.title.indexOf("NEAR") === 0;
  // Banner title auto-fits the rail width: long states shrink, never clip.
  let bannerSize = 23;
  ctx.font = SL.font(bannerSize, true);
  while (ctx.measureText(banner.title).width > w - 24 && bannerSize > 14) {
    bannerSize -= 1;
    ctx.font = SL.font(bannerSize, true);
  }
  SL.text(ctx, banner.title, x + 12, 90, bannerSize, hot ? SL.THEME.red : SL.THEME.green, true);
  SL.text(ctx, banner.sub, x + 12, 108, 11.5, "#5b6b4a", false);
  ctx.strokeStyle = SL.THEME.line; ctx.beginPath(); ctx.moveTo(x + 12, 116); ctx.lineTo(x + w - 12, 116); ctx.stroke();
  // Seal vs carry, priced with the loss — the decision, in giant numerals.
  SL.text(ctx, "SEAL vs CARRY", x + 12, 136, 13, "#8a7a52", true);
  SL.text(ctx, "SEAL " + SL.money(p.sealed + p.carried), x + 12, 163, 25, SL.THEME.teal, true);
  SL.text(ctx, "safe forever", x + 12, 180, 12, "#5b6b4a", false);
  SL.text(ctx, "CARRY " + SL.money(p.carried) + " x" + SL.carryMultiplier(p.carriedItems).toFixed(2),
    x + 12, 205, 21, "#8a5a12", true);
  SL.text(ctx, "= " + SL.money(SL.carryValue(p)) + " · heat +" + (p.carriedItems * 4) + "%",
    x + 12, 224, 14, "#8a5a12", true);
  SL.text(ctx, "caught drops " + SL.money(SL.carryValue(p)), x + 12, 242, 14, SL.THEME.red, true);
  ctx.beginPath(); ctx.moveTo(x + 12, 252); ctx.lineTo(x + w - 12, 252); ctx.stroke();
  // Shade bank: the spendable resource.
  SL.text(ctx, "SHADE BANK", x + 12, 272, 13, "#8a7a52", true);
  SL.text(ctx, p.shadeVeil > 0 ? "VEILED " + p.shadeVeil.toFixed(1) + "s" : p.shadeBank.toFixed(1) + "s",
    x + w - 12, 274, 19, SL.THEME.teal, true, "right");
  SL.meter(ctx, x + 12, 281, w - 24, p.shadeBank / SL.SHADE_MAX, SL.THEME.teal);
  SL.text(ctx, SL.lightLabel(p.exposure), x + 12, 306, 15, p.exposure > 0.9 ? "#8a5a12" : SL.THEME.teal, true);
  SL.text(ctx, SL.footfallLabel(g), x + w - 12, 306, 15,
    SL.footfallLabel(g) === "CLATTER" ? SL.THEME.red : SL.THEME.green, true, "right");
  ctx.beginPath(); ctx.moveTo(x + 12, 316); ctx.lineTo(x + w - 12, 316); ctx.stroke();
  // Roster with suspicion %.
  SL.text(ctx, "WARDENS " + g.wardens.length + " · learn their rounds", x + 12, 336, 13, "#8a7a52", true);
  let ry = 358;
  for (const row of SL.rosterRows(g)) {
    SL.text(ctx, row.name, x + 12, ry, 15.5, SL.THEME.ink, true);
    SL.text(ctx, row.label, x + w - 12, ry, 13.5, row.hot ? SL.THEME.red : "#5b6b4a", row.hot, "right");
    ry += 20;
  }
  ctx.beginPath(); ctx.moveTo(x + 12, ry + 2); ctx.lineTo(x + w - 12, ry + 2); ctx.stroke();
  const ty = ry + 24;
  SL.text(ctx, "Sprinklers " + SL.sprinklerLabel(g), x + 12, ty, 13.5, "#3a6b8a", true);
  SL.text(ctx, "Noon bell in " + SL.fmtTime(g.bellIn) + " · " + SL.sunPhase(g.t), x + 12, ty + 18, 12.5, "#5b6b4a", false);
  SL.text(ctx, "ROUNDS " + (g.roundIdx + 1) + " / 8 · " + SL.TOTAL_WARDENS + " wardens", x + 12, 530, 14.5, SL.THEME.ink, true);
  SL.drawRoundsMini(ctx, g, x + 22, 550);
};
