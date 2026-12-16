// The shade-thief: walks, sneaks, carries pods that glint in sun.
SL.makePlayer = function (start) {
  return {
    x: start.x, y: start.y, r: 11, angle: -Math.PI / 2,
    sneaking: false, moving: false, stepT: 0,
    carried: 0, carriedItems: 0, sealed: 0,
    shadeBank: 3.0, shadeVeil: 0, exposure: 0.45, surface: null
  };
};
SL.playerSpeed = function (p) {
  let v = p.sneaking ? 62 : 128;
  if (p.carriedItems >= 3) v *= 0.88; // a heavy satchel is a priced choice too
  if (p.shadeVeil > 0) v *= 1.18;
  return v;
};
