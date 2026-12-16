// Light map: noon sun is exposure, awning shade is safety you can bank.
// exposureAt returns 0 in deep shade, 1 in full sun, ~0.45 in dapple.
SL.exposureAt = function (level, p) {
  for (const s of level.shade) if (SL.inRect(p, s)) return 0;
  for (const s of level.sun) if (SL.inRect(p, s)) return 1;
  return 0.45;
};
SL.lightLabel = function (exposure) {
  if (exposure <= 0.01) return "IN THE SHADE";
  if (exposure >= 0.99) return "FULL SUN";
  return "DAPPLE";
};
// Shade drifts a few pixels as noon passes: routes age, patience pays.
SL.shadeDrift = function (level, t) {
  const dx = Math.sin(t / 45) * 7;
  return level.shade.map(function (s) { return { x: s.x + dx, y: s.y, w: s.w, h: s.h }; });
};
