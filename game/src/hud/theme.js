// Bright noon palette: cream stone, deep-green ink, gold sun, teal shade.
// Deliberately the inverse of a night stealth game — light is the danger.
SL.THEME = {
  ink: "#17301f", paper: "#f6ecc9", panel: "#fff8e2", line: "#b9a86a",
  green: "#2e6b34", teal: "#1f6f6b", gold: "#e8a812", sun: "#ffd75e",
  terra: "#c0562f", red: "#a33b2e", shade: "rgba(31,111,107,0.34)",
  coneCalm: "rgba(232,150,10,0.24)", coneHot: "rgba(192,86,47,0.32)"
};
SL.font = function (size, bold) { return (bold ? "700 " : "") + size + "px Georgia, 'Times New Roman', serif"; };
SL.text = function (ctx, str, x, y, size, color, bold, align) {
  ctx.fillStyle = color; ctx.font = SL.font(size, bold);
  ctx.textAlign = align || "left"; ctx.textBaseline = "alphabetic";
  ctx.fillText(str, x, y);
};
SL.panel = function (ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill || SL.THEME.panel;
  ctx.strokeStyle = SL.THEME.line; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 7); ctx.fill(); ctx.stroke();
};
SL.meter = function (ctx, x, y, w, frac, color) {
  ctx.fillStyle = "rgba(23,48,31,0.14)"; ctx.fillRect(x, y, w, 8);
  ctx.fillStyle = color; ctx.fillRect(x, y, w * SL.clamp(frac, 0, 1), 8);
};
