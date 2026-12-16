// The priced decision, every round: SEAL pods in the shade vault at face
// value, safe forever — or CARRY them out through the sun at x1.25 per pod
// while heat climbs +4% each, and a catch drops the whole satchel.
SL.carryMultiplier = function (items) { return 1 + items * 0.25; };
SL.carryValue = function (p) { return Math.round(p.carried * SL.carryMultiplier(p.carriedItems)); };
SL.sealPods = function (g) {
  const p = g.player;
  if (p.carried <= 0) { SL.addFloater(g, p.x, p.y - 26, "satchel empty", "#7a6a3a"); return 0; }
  const amount = p.carried;
  p.sealed += amount;
  SL.addFloater(g, p.x, p.y - 30, "SEALED " + SL.money(amount) + " SAFE", "#2e6b34");
  SL.sfxSeal();
  p.carried = 0; p.carriedItems = 0;
  return amount;
};
SL.decisionLine = function (g) {
  const p = g.player, worst = SL.worstWarden(g);
  if (p.carried <= 0) return "Seal pods safe, or carry them hot through the sun.";
  return "Seal " + SL.money(p.sealed + p.carried) + " safe. Carry " + SL.money(p.carried) +
    " pays " + SL.money(SL.carryValue(p)) + " — if " + (worst ? worst.name : "no one") +
    " does not lay a hand on you.";
};
