// Footer: priced tools, hands, and the decision sentence.
SL.drawFooter = function (ctx, g) {
  const y = 572;
  SL.TOOLS.forEach(function (tool, i) {
    const x = 16 + i * 168;
    SL.panel(ctx, x, y, 160, 44, g.tools.active === i ? "#fdf3cf" : SL.THEME.panel);
    SL.text(ctx, String(i + 1), x + 10, y + 18, 12, "#8a7a52", true);
    SL.text(ctx, tool.name, x + 26, y + 19, 14.5, SL.THEME.ink, true);
    SL.text(ctx, "−" + SL.money(tool.price), x + 26, y + 37, 12.5, "#8a5a12", true);
    SL.text(ctx, "x" + g.tools.counts[i], x + 148, y + 19, 14, SL.THEME.ink, true, "right");
    if (g.tools.active === i) SL.text(ctx, "ACTIVE", x + 148, y + 37, 10.5, SL.THEME.green, true, "right");
  });
  SL.panel(ctx, 528, y, 224, 44, SL.THEME.panel);
  SL.text(ctx, "HANDS", 540, y + 17, 11, "#8a7a52", true);
  SL.text(ctx, SL.lightLabel(g.player.exposure), 740, y + 17, 12, SL.THEME.teal, true, "right");
  SL.text(ctx, "WASD walk · Shift sneak · E take/seal/exit", 540, y + 33, 11.5, "#3d4a34", false);
  SL.text(ctx, "Space spend shade · " + SL.glintLabel(g.player), 540, y + 45, 11.5, "#3d4a34", false);
  SL.panel(ctx, 764, y, 244, 44, "#fdf3cf");
  SL.text(ctx, SL.TOOLS[g.tools.active].name, 776, y + 19, 14.5, SL.THEME.ink, true);
  SL.text(ctx, SL.TOOLS[g.tools.active].desc, 776, y + 37, 11, "#5b6b4a", false);
  SL.text(ctx, SL.decisionLine(g), 16, 631, 13.5, SL.THEME.ink, true);
  SL.text(ctx, "P pause · R restart · L rounds", 1008, 631, 12, "#8a7a52", false, "right");
};
SL.drawOverlay = function (ctx, g) {
  if (!g.paused && !g.won && !g.showRounds) return;
  ctx.fillStyle = "rgba(23,48,31,0.72)"; ctx.fillRect(0, 0, 1024, 640);
  SL.panel(ctx, 262, 150, 500, 330, SL.THEME.panel);
  if (g.won) {
    SL.text(ctx, "OUT UNSEEN", 512, 215, 34, SL.THEME.green, true, "center");
    SL.text(ctx, g.winLine, 512, 255, 16, SL.THEME.ink, true, "center");
    SL.text(ctx, SL.gradeLine(g), 512, 290, 16, "#8a5a12", true, "center");
    SL.text(ctx, SL.honours(g), 512, 318, 14, "#5b6b4a", false, "center");
    SL.text(ctx, "Enter: next round · R: replay", 512, 340, 15, "#5b6b4a", false, "center");
  } else if (g.showRounds) {
    SL.text(ctx, "THE EIGHT ROUNDS", 512, 195, 26, SL.THEME.ink, true, "center");
    SL.CAMPAIGN.forEach(function (r, i) {
      const done = g.save.roundsDone.includes(i);
      SL.text(ctx, (i + 1) + ". " + r.name + " — " + r.wardens + " wardens · par " + r.par + "s" + (done ? " ✓" : ""),
        512, 232 + i * 27, 15, i === g.roundIdx ? SL.THEME.green : "#3d4a34", i === g.roundIdx, "center");
    });
    SL.text(ctx, "L: back to the glasshouse", 512, 462, 13, "#8a7a52", false, "center");
  } else {
    SL.text(ctx, "PAUSED", 512, 280, 34, SL.THEME.ink, true, "center");
    SL.text(ctx, "P: resume · R: restart round", 512, 325, 15, "#5b6b4a", false, "center");
  }
};
