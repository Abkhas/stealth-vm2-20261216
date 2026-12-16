// Pollen motes in sunbeams and sprinkler mist: light you can read.
SL.makeMotes = function (rng) {
  const motes = [];
  for (let i = 0; i < 70; i++) motes.push({ x: rng() * 736, y: rng() * 500, s: rng() * 2 + 0.8, p: rng() * 7 });
  return motes;
};
SL.drawMotes = function (ctx, g) {
  ctx.fillStyle = "rgba(255,215,94,0.75)";
  for (const m of g.motes) {
    const x = m.x + Math.sin(g.t * 0.6 + m.p) * 6;
    const y = m.y + Math.cos(g.t * 0.45 + m.p) * 4;
    ctx.beginPath(); ctx.arc(x, y, m.s, 0, 7); ctx.fill();
  }
  if (g.sprinklerOn) {
    ctx.fillStyle = "rgba(120,180,210,0.16)";
    ctx.fillRect(0, 0, 736, 500);
    ctx.strokeStyle = "rgba(90,150,190,0.5)";
    for (let i = 0; i < 26; i++) {
      const x = (i * 83 + g.t * 160) % 736;
      ctx.beginPath(); ctx.moveTo(x, (i * 47) % 500); ctx.lineTo(x - 7, (i * 47) % 500 + 16); ctx.stroke();
    }
  }
};
SL.drawNoiseRing = function (ctx, g) {
  if (!g.player.moving || g.noiseR <= 0) return;
  ctx.strokeStyle = g.noiseR > 70 ? "rgba(163,59,46,0.75)" : "rgba(46,107,52,0.6)";
  ctx.setLineDash([5, 5]); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(g.player.x, g.player.y, g.noiseR, 0, 7); ctx.stroke();
  ctx.setLineDash([]);
};
