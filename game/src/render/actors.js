// Actors: wardens in terracotta with name + suspicion; you in deep teal.
SL.drawWarden = function (ctx, g, w) {
  ctx.fillStyle = "rgba(23,48,31,0.25)";
  ctx.beginPath(); ctx.ellipse(w.x + 3, w.y + 12, 12, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = w.state === "HUNTING" ? "#a33b2e" : "#c0562f";
  ctx.beginPath(); ctx.arc(w.x, w.y, 12, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff8e2"; ctx.lineWidth = 2.4; ctx.stroke();
  // Straw hat + facing tick.
  ctx.fillStyle = "#e8cf8a"; ctx.beginPath(); ctx.arc(w.x, w.y, 7.5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#17301f"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w.x, w.y);
  ctx.lineTo(w.x + Math.cos(w.angle) * 17, w.y + Math.sin(w.angle) * 17); ctx.stroke();
  const label = w.suspicion >= 8 ? w.name + " " + Math.round(w.suspicion) + "%" : w.name;
  ctx.font = SL.font(12, true);
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = w.suspicion >= 40 ? "#a33b2e" : "rgba(23,48,31,0.88)";
  ctx.beginPath(); ctx.roundRect(w.x - tw / 2 - 6, w.y - 36, tw + 12, 18, 5); ctx.fill();
  SL.text(ctx, label, w.x, w.y - 23, 12, "#fff8e2", true, "center");
  if (w.speechT > 0) {
    ctx.font = SL.font(13, true);
    const sw = ctx.measureText(w.speech).width;
    const sx = SL.clamp(w.x, sw / 2 + 8, 736 - sw / 2 - 8);
    ctx.fillStyle = "#fff8e2"; ctx.strokeStyle = SL.THEME.line;
    ctx.beginPath(); ctx.roundRect(sx - sw / 2 - 8, w.y - 66, sw + 16, 22, 7); ctx.fill(); ctx.stroke();
    SL.text(ctx, w.speech, sx, w.y - 51, 13, SL.THEME.ink, true, "center");
  }
};
SL.drawPlayer = function (ctx, g) {
  const p = g.player;
  if (p.shadeVeil > 0) {
    ctx.fillStyle = "rgba(31,111,107,0.38)";
    ctx.beginPath(); ctx.arc(p.x, p.y, 24 + Math.sin(g.t * 6) * 3, 0, 7); ctx.fill();
    SL.text(ctx, "VEILED " + p.shadeVeil.toFixed(1) + "s", p.x, p.y - 34, 13, "#14524e", true, "center");
  }
  ctx.fillStyle = "rgba(23,48,31,0.3)";
  ctx.beginPath(); ctx.ellipse(p.x + 3, p.y + 12, 12, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#14524e";
  ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, 7); ctx.fill();
  ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#fff8e2"; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill();
  if (p.carriedItems > 0) {
    ctx.fillStyle = "#e8a812"; ctx.beginPath(); ctx.arc(p.x + 11, p.y + 8, 7, 0, 7); ctx.fill();
    SL.text(ctx, String(p.carriedItems), p.x + 11, p.y + 12, 11, "#17301f", true, "center");
  }
  SL.text(ctx, "YOU", p.x, p.y + 28, 12, "#14524e", true, "center");
};
