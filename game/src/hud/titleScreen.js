// Title card over a live round (never a cold menu): the game shows behind it.
SL.drawTitle = function (ctx, g) {
  ctx.fillStyle = "rgba(23,48,31,0.45)"; ctx.fillRect(0, 0, 1024, 640);
  SL.panel(ctx, 212, 120, 600, 380, SL.THEME.panel);
  SL.text(ctx, "SHADELEDGER", 512, 185, 46, SL.THEME.ink, true, "center");
  SL.text(ctx, "a noon glasshouse heist — shade is money", 512, 218, 17, "#5b6b4a", false, "center");
  const lines = [
    "8 rounds · 34 wardens on rounds you can learn",
    "Bank shade standing in shadow. Spend it to cross the sun.",
    "Seal pods safe at face value — or carry them hot at x1.25 each,",
    "heat +4% a pod, and a catch drops the whole satchel.",
    "Near misses recover. Gravel clatters. Sprinklers mask you."
  ];
  lines.forEach(function (s, i) { SL.text(ctx, s, 512, 262 + i * 28, 16, "#3d4a34", i === 1, "center"); });
  SL.text(ctx, "WASD walk · Shift sneak · E take/seal/exit · Space spend shade", 512, 425, 14, "#8a7a52", false, "center");
  SL.text(ctx, "click / Enter to begin round 1 — " + SL.CAMPAIGN[0].name, 512, 462, 17, SL.THEME.green, true, "center");
};
