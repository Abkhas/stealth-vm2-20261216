// The noon clock: shade lines drift, then the bell. Time is a route cost.
SL.sunPhase = function (t) {
  if (t < 60) return "shade holds";
  if (t < 150) return "shade drifting east";
  if (t < 240) return "shade thinning";
  return "bell rung — house awake";
};
SL.sunClockLabel = function (g) {
  return "Noon +" + SL.fmtTime(g.t) + " · " + SL.sunPhase(g.t);
};
// Late rounds thin the awnings: effective shade shrinks as noon passes.
SL.shadeThinFactor = function (g) {
  return SL.clamp(1 - Math.max(0, g.t - 150) / 600, 0.82, 1);
};
