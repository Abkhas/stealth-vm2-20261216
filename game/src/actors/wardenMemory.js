// Warden memory: a searching warden checks your last-seen spot, then the
// nearest shade edge — they learn where thieves hide, within one round.
SL.memoryTarget = function (g, w) {
  if (!w.lastSeen) return null;
  if (SL.dist(w, w.lastSeen) > 24) return w.lastSeen;
  let best = null, bd = 1e9;
  for (const s of g.level.shade) {
    const c = { x: s.x + s.w / 2, y: s.y + s.h / 2 };
    const d = SL.dist(w.lastSeen, c);
    if (d < bd) { bd = d; best = c; }
  }
  return best;
};
SL.forgetRate = function (g, w) {
  // Shade forgives; a full satchel in sun is remembered longer.
  let r = g.player.exposure <= 0.01 ? 11 : 5.5;
  if (g.player.carriedItems >= 3) r *= 0.75;
  return r;
};
