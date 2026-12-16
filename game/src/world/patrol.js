// Learnable patrols: each warden walks a dotted loop of numbered waypoints,
// pauses, and looks along the next leg. Loops are fixed per round: learn them.
SL.patrolLoops = [
  [[90, 130], [330, 130], [330, 215], [90, 215]],
  [[640, 120], [430, 120], [430, 215], [640, 215]],
  [[120, 300], [370, 300], [370, 395], [120, 395]],
  [[650, 300], [440, 300], [440, 400], [650, 400]],
  [[370, 60], [370, 250], [180, 250], [180, 60]],
  [[560, 460], [200, 460], [200, 395], [560, 395]],
  [[90, 60], [90, 250], [250, 250], [250, 60]],
  [[660, 60], [660, 250], [500, 250], [500, 60]]
];
SL.makePatrol = function (roundIdx, slot) {
  const loop = SL.patrolLoops[(slot * 2 + roundIdx) % SL.patrolLoops.length];
  return loop.map(function (p) { return { x: p[0], y: p[1] }; });
};
SL.patrolLength = function (pts) {
  let total = 0;
  for (let i = 0; i < pts.length; i++) total += SL.dist(pts[i], pts[(i + 1) % pts.length]);
  return total;
};
