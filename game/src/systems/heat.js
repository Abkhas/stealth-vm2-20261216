// Heat: the house-wide alarm. Carrying pods and being hunted raise it;
// at 100% the noon bell rings and every warden hunts.
SL.addHeat = function (g, amount, why) {
  g.heat = SL.clamp(g.heat + amount, 0, 100);
  if (why) g.heatWhy = why;
  if (g.heat >= 100 && !g.bellRung) {
    g.bellRung = true;
    SL.sfxBell();
    for (const w of g.wardens) { w.state = "HUNTING"; w.lastSeen = { x: g.player.x, y: g.player.y }; }
    SL.addFloater(g, g.player.x, g.player.y - 44, "NOON BELL — ALL HUNTING", "#a33b2e");
  }
};
SL.heatLabel = function (g) {
  if (g.heat >= 75) return "bell imminent";
  if (g.heat >= 45) return "wardens stirred";
  if (g.heat >= 18) return "murmurs";
  return "quiet house";
};
SL.caught = function (g, w) {
  const p = g.player, dropped = SL.carryValue(p);
  g.caughtCount += 1;
  SL.addFloater(g, p.x, p.y - 40, "CAUGHT by " + w.name + " — dropped " + SL.money(dropped), "#a33b2e");
  p.carried = 0; p.carriedItems = 0;
  p.x = g.level.start.x; p.y = g.level.start.y;
  p.shadeBank = Math.max(0, p.shadeBank - 2);
  for (const x of g.wardens) { x.suspicion = Math.min(x.suspicion, 30); x.state = "ON ROUNDS"; x.lastSeen = null; }
  SL.addHeat(g, 10, "caught by " + w.name);
  g.flash = 0.6;
};
