// Recovery beats: near miss, then shade, then the house forgets you.
SL.stepRecovery = function (g, dt) {
  if (g.nearMissT > 0) g.nearMissT -= dt;
  if (g.recoveredT > 0) g.recoveredT -= dt;
  if (g.flash > 0) g.flash -= dt;
  if (g.decoy) { g.decoy.t -= dt; if (g.decoy.t <= 0) g.decoy = null; }
};
SL.bannerState = function (g) {
  const worst = SL.worstWarden(g);
  if (SL.anyHunting(g)) return { title: "HUNTING", sub: worst.name + " has your scent — break the line, find shade." };
  if (g.nearMissT > 0 && g.nearMiss) return { title: "NEAR MISS · " + g.nearMiss.name, sub: "A cone brushed your satchel. Stay in shade." };
  if (g.recoveredT > 0 && g.recovered) return { title: "LOST THEM · " + g.recovered.name, sub: "The shade kept you. Bank more of it." };
  if (g.player.shadeVeil > 0) return { title: "SHADE VEIL " + g.player.shadeVeil.toFixed(1) + "s", sub: "Spent shadow wraps you — cross the sun now." };
  if (g.sprinklerOn) return { title: "SPRINKLERS MASK YOU", sub: "Hiss covers gravel — move now, quietly." };
  return { title: SL.lightLabel(g.player.exposure), sub: g.level.def.note };
};
