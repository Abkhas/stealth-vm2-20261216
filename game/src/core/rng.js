// Seeded RNG: every round layout is reproducible from its seed.
window.SL = window.SL || {};
SL.makeRng = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
};
SL.pick = function (rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; };
SL.shuffle = function (rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};
