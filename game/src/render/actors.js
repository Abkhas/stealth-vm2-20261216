// Actors: big wardens in terracotta with name + suspicion; you in deep teal.
// Sprites are deliberately large so the sheet reads at thumbnail size.
SL.drawWarden = function (ctx, g, w) {
  ctx.fillStyle = "rgba(23,48,31,0.25)";
  ctx.beginPath(); ctx.ellipse(w.x + 4, w.y + 17, 17, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = w.state === "HUNTING" ? "#a33b2e" : "#c0562f";
  ctx.beginPath(); ctx.arc(w.x, w.y, 17, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff8e2"; ctx.lineWidth = 3; ctx.stroke();
  // Straw hat + facing tick.
  ctx.fillStyle = "#e8cf8a"; ctx.beginPath(); ctx.arc(w.x, w.y, 10.5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#17301f"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(w.x, w.y);
  ctx.lineTo(w.x + Math.cos(w.angle) * 24, w.y + Math.sin(w.angle) * 24); ctx.stroke();
  const label = w.suspicion >= 8 ? w.name + " " + Math.round(w.suspicion) + "%" : w.name;
  ctx.font = SL.font(14, true);
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = w.suspicion >= 40 ? "#a33b2e" : "rgba(23,48,31,0.9)";
  ctx.beginPath(); ctx.roundRect(w.x - tw / 2 - 7, w.y - 46, tw + 14, 21, 6); ctx.fill();
  SL.text(ctx, label, w.x, w.y - 31, 14, "#fff8e2", true, "center");
  if (w.speechT > 0) {
    ctx.font = SL.font(14.5, true);
    const sw = ctx.measureText(w.speech).width;
    const sx = SL.clamp(w.x, sw / 2 + 8, 736 - sw / 2 - 8);
    ctx.fillStyle = "#fff8e2"; ctx.strokeStyle = SL.THEME.line; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(sx - sw / 2 - 9, w.y - 80, sw + 18, 25, 8); ctx.fill(); ctx.stroke();
    SL.text(ctx, w.speech, sx, w.y - 63, 14.5, SL.THEME.ink, true, "center");
  }
};
SL.drawPlayer = function (ctx, g) {
  const p = g.player;
  if (p.shadeVeil > 0) {
    ctx.fillStyle = "rgba(31,111,107,0.38)";
    ctx.beginPath(); ctx.arc(p.x, p.y, 32 + Math.sin(g.t * 6) * 3, 0, 7); ctx.fill();
    SL.text(ctx, "VEILED " + p.shadeVeil.toFixed(1) + "s", p.x, p.y - 44, 15, "#14524e", true, "center");
  }
  ctx.fillStyle = "rgba(23,48,31,0.3)";
  ctx.beginPath(); ctx.ellipse(p.x + 4, p.y + 17, 17, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#14524e";
  ctx.beginPath(); ctx.arc(p.x, p.y, 17, 0, 7); ctx.fill();
  ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#fff8e2"; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, 7); ctx.fill();
  if (p.carriedItems > 0) {
    ctx.fillStyle = "#e8a812"; ctx.beginPath(); ctx.arc(p.x + 15, p.y + 11, 9.5, 0, 7); ctx.fill();
    ctx.strokeStyle = "#17301f"; ctx.lineWidth = 2; ctx.stroke();
    SL.text(ctx, String(p.carriedItems), p.x + 15, p.y + 16, 13, "#17301f", true, "center");
  }
  SL.text(ctx, "YOU", p.x, p.y + 38, 14, "#14524e", true, "center");
};
