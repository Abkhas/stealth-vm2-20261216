// Score preview: what you would walk out with if the gate opened now.
SL.scorePreview = function (g) {
  const p = g.player;
  return p.sealed + SL.carryValue(p);
};
SL.gradeLine = function (g) {
  const par = g.level.def.par;
  if (g.t <= par && g.caughtCount === 0) return "GHOST OF NOON — under par, never caught";
  if (g.caughtCount === 0) return "UNSEEN — never caught";
  return "OUT, BUT REMEMBERED — caught " + g.caughtCount + "x";
};
