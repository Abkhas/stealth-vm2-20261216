// Props: planter cover, priced pods, shade vault, exit gate, decoy.
SL.drawProps = function (ctx, g) {
  const L = g.level;
  for (const c of L.cover) {
    ctx.fillStyle = "#7a4a2b"; ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.fillStyle = ["#3d7a3a", "#2e6b34", "#4c8a44"][c.kind];
    ctx.fillRect(c.x + 4, c.y + 4, c.w - 8, c.h - 8);
    ctx.fillStyle = "rgba(255,248,226,0.85)";
    for (let x = c.x + 14; x < c.x + c.w - 8; x += 26) {
      ctx.beginPath(); ctx.arc(x, c.y + c.h / 2 + ((x * 3) % 9) - 4, 3.4, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "rgba(23,48,31,0.65)"; ctx.strokeRect(c.x, c.y, c.w, c.h);
  }
  SL.text(ctx, "planter cover — hide here", 368, 220, 12, "rgba(255,248,226,0.95)", true, "center");
  // Shade vault (seal) and exit gate.
  const v = L.vault;
  ctx.fillStyle = "#14524e"; ctx.beginPath(); ctx.roundRect(v.x, v.y, v.w, v.h, 7); ctx.fill();
  SL.text(ctx, "SEAL", v.x + v.w / 2, v.y + 22, 16, "#fff8e2", true, "center");
  SL.text(ctx, SL.money(g.player.sealed), v.x + v.w / 2, v.y + 41, 14, "#ffd75e", true, "center");
  const e = L.exit, open = SL.gateOpen(g);
  ctx.fillStyle = open ? "#2e6b34" : "#8a7a52";
  ctx.beginPath(); ctx.roundRect(e.x, e.y, e.w, e.h, 7); ctx.fill();
  SL.text(ctx, open ? "EXIT" : "LOCKED", e.x + e.w / 2, e.y + 26, open ? 16 : 13, "#fff8e2", true, "center");
  SL.text(ctx, open ? "slip out" : g.level.def.pods + " pods", e.x + e.w / 2, e.y + 43, 11, "#fff8e2", false, "center");
  for (const pod of L.pods) {
    if (pod.taken) continue;
    ctx.fillStyle = "#e8a812"; ctx.beginPath(); ctx.arc(pod.x, pod.y, 10, 0, 7); ctx.fill();
    ctx.strokeStyle = "#8a5a12"; ctx.lineWidth = 2; ctx.stroke();
    SL.text(ctx, SL.money(pod.value), pod.x, pod.y + 4, 11, "#17301f", true, "center");
    SL.text(ctx, pod.label, pod.x, pod.y + 24, 11, "#8a5a12", true, "center");
  }
  if (g.decoy) {
    ctx.strokeStyle = "#c0562f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(g.decoy.x, g.decoy.y, 12 + Math.sin(g.t * 9) * 3, 0, 7); ctx.stroke();
    SL.text(ctx, "RATTLE!", g.decoy.x, g.decoy.y - 18, 12, "#a33b2e", true, "center");
  }
};
