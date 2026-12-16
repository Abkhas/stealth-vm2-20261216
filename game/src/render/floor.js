// Floor: cream stone chequer, gold sun patches, teal awning shade, gravel, grass.
SL.drawFloor = function (ctx, g) {
  const L = g.level;
  ctx.fillStyle = "#efe3ba"; ctx.fillRect(0, 0, 736, 500);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 15; x++) {
    if ((x + y) % 2 === 0) { ctx.fillStyle = "rgba(185,168,106,0.20)"; ctx.fillRect(x * 50, y * 50, 50, 50); }
  }
  for (const gr of L.grass) { ctx.fillStyle = "#9fbf72"; ctx.fillRect(gr.x, gr.y, gr.w, gr.h); }
  for (const gv of L.gravel) {
    ctx.fillStyle = "#d8c493"; ctx.fillRect(gv.x, gv.y, gv.w, gv.h);
    ctx.fillStyle = "rgba(122,96,52,0.55)";
    for (let x = gv.x + 6; x < gv.x + gv.w; x += 13) for (let y = gv.y + 5; y < gv.y + gv.h; y += 9) {
      ctx.beginPath(); ctx.arc(x + ((y * 7) % 5), y, 1.6, 0, 7); ctx.fill();
    }
  }
  for (const s of L.sun) {
    ctx.fillStyle = "rgba(255,215,94,0.52)"; ctx.fillRect(s.x, s.y, s.w, s.h);
    ctx.strokeStyle = "rgba(232,168,18,0.65)"; ctx.strokeRect(s.x, s.y, s.w, s.h);
  }
  SL.text(ctx, "FULL SUN — seen fast", 365, 172, 13, "#8a5a12", true, "center");
  for (const s of SL.shadeDrift(L, g.t)) {
    ctx.fillStyle = SL.THEME.shade; ctx.fillRect(s.x, s.y, s.w, s.h);
    ctx.strokeStyle = "rgba(31,111,107,0.75)"; ctx.setLineDash([7, 5]);
    ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.setLineDash([]);
  }
  SL.text(ctx, "AWNING SHADE — bank it", 185, 172, 13, "#14524e", true, "center");
  SL.text(ctx, "GRAVEL CLATTERS", 120, 256, 12, "#7a6034", true, "center");
  // Room labels, big enough to survive the 768x480 shrink.
  const rooms = [[140, 24], [368, 24], [612, 24], [140, 492], [612, 492]];
  const names = [SL.ROOMS[g.roundIdx % 8], "", SL.ROOMS[(g.roundIdx + 3) % 8], "POTTING SHED", "TRELLIS WALK"];
  rooms.forEach(function (r, i) { SL.text(ctx, names[i], r[0], r[1], 14, "rgba(23,48,31,0.72)", true, "center"); });
};
