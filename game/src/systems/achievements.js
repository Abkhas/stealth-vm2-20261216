// Round honours: named ways to win, shown on the win card.
SL.honours = function (g) {
  const out = [];
  if (g.caughtCount === 0) out.push("Never caught");
  if (g.t <= g.level.def.par) out.push("Under par " + g.level.def.par + "s");
  if (g.player.sealed >= 150) out.push("Sealed " + SL.money(g.player.sealed) + " safe");
  if (g.player.carriedItems >= 3) out.push("Carried " + g.player.carriedItems + " pods hot");
  if (g.heat < 25) out.push("House stayed quiet");
  return out.length ? out.join(" · ") : "Out, but remembered";
};
SL.campaignLine = function (save) {
  return save.roundsDone.length + "/8 rounds cleared · best " + SL.money(save.best) +
    " · sealed all-time " + SL.money(save.sealedTotal);
};
