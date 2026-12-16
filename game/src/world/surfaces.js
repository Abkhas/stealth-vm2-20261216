// Surfaces price your footsteps: gravel CLATTERS, grass is silent, stone is soft.
SL.surfaceAt = function (level, p) {
  for (const g of level.gravel) if (SL.inRect(p, g)) return { name: "GRAVEL", noise: 1, label: "CLATTER" };
  for (const g of level.grass) if (SL.inRect(p, g)) return { name: "GRASS", noise: 0.12, label: "SILENT" };
  return { name: "STONE", noise: 0.45, label: "SOFT" };
};
SL.noiseRadius = function (surface, sneaking, sprinklerOn) {
  let r = 26 + surface.noise * 74;
  if (sneaking) r *= 0.42;
  if (sprinklerOn) r *= 0.35; // sprinkler hiss masks steps, like a pump beat
  return r;
};
