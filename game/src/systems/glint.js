// Satchel glint: carried pods catch the sun. The fuller and sunnier,
// the faster a cone fills — carrying is priced in visibility, not just heat.
SL.glintFactor = function (p) {
  if (p.carriedItems === 0 || p.exposure <= 0.9) return 1;
  return 1 + p.carriedItems * 0.22;
};
SL.glintLabel = function (p) {
  if (p.carriedItems === 0) return "satchel empty — no glint";
  if (p.exposure > 0.9) return "pods GLINTING in sun";
  if (p.exposure <= 0.01) return "pods dark in shade";
  return "pods dull in dapple";
};
SL.drawGlint = function (ctx, g) {
  const p = g.player;
  if (p.carriedItems === 0 || p.exposure <= 0.9) return;
  ctx.strokeStyle = "rgba(232,168,18,0.9)"; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const a = g.t * 2 + i * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(p.x + Math.cos(a) * 15, p.y + Math.sin(a) * 15);
    ctx.lineTo(p.x + Math.cos(a) * 23, p.y + Math.sin(a) * 23);
    ctx.stroke();
  }
};
