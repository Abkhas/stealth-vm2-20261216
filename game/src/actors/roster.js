// Roster: every warden's state and suspicion %, worst first, for the rail.
SL.rosterRows = function (g) {
  return g.wardens.slice().sort(function (a, b) { return b.suspicion - a.suspicion; })
    .map(function (w) { return { name: w.name, label: SL.wardenLabel(w), hot: w.suspicion >= 40 }; });
};
SL.worstWarden = function (g) {
  let worst = null;
  for (const w of g.wardens) if (!worst || w.suspicion > worst.suspicion) worst = w;
  return worst;
};
SL.anyHunting = function (g) { return g.wardens.some(function (w) { return w.state === "HUNTING"; }); };
