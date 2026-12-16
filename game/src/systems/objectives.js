// Objective: take the round's pods, then slip out the east gate unseen.
// Sealing is optional; carrying out pays the multiplier. Both are priced.
SL.objectiveText = function (g) {
  const need = g.level.def.pods, have = g.podsTaken;
  if (have < need) return "Take " + need + " pods (" + have + "/" + need + "), then slip out unseen";
  return "Gate open — seal safe, or carry hot and slip out unseen";
};
SL.gateOpen = function (g) { return g.podsTaken >= g.level.def.pods; };
SL.tryExit = function (g) {
  const p = g.player;
  if (!SL.gateOpen(g)) {
    SL.addFloater(g, p.x, p.y - 26, "gate locked — " + (g.level.def.pods - g.podsTaken) + " pods to take", "#a33b2e");
    return false;
  }
  const carriedOut = SL.carryValue(p);
  g.score = p.sealed + carriedOut;
  g.won = true;
  g.winLine = "Out unseen: sealed " + SL.money(p.sealed) + " + carried " + SL.money(carriedOut) +
    " = " + SL.money(g.score) + " in " + SL.fmtTime(g.t) + " (par " + g.level.def.par + "s)";
  SL.recordRoundWin(g.save, g.roundIdx, g.score, p.sealed);
  return true;
};
