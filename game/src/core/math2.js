// Small 2D helpers shared by patrols, cones and collision.
SL.clamp = function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
SL.dist = function (a, b) { const dx = a.x - b.x, dy = a.y - b.y; return Math.hypot(dx, dy); };
SL.angleTo = function (a, b) { return Math.atan2(b.y - a.y, b.x - a.x); };
SL.angleDiff = function (a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
};
SL.lerp = function (a, b, t) { return a + (b - a) * t; };
SL.inRect = function (p, r) { return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h; };
SL.rectsOverlap = function (a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
};
SL.fmtTime = function (sec) {
  const m = Math.floor(sec / 60), s = sec - m * 60;
  return m + ":" + (s < 10 ? "0" : "") + s.toFixed(1);
};
SL.money = function (n) { return "$" + Math.round(n); };
