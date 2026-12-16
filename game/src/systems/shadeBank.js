// THE TWIST — shade is spendable: bank seconds standing in awning shadow,
// spend them (Space) on a veil that lets you cross full sun nearly unseen.
// Every second banked is a second not looting; every veil is shade you earned.
SL.SHADE_MAX = 9;
SL.stepShadeBank = function (g, dt) {
  const p = g.player;
  if (p.shadeVeil > 0) {
    p.shadeVeil = Math.max(0, p.shadeVeil - dt);
    if (p.shadeVeil === 0) SL.addFloater(g, p.x, p.y - 26, "veil spent", "#5b7a4a");
  } else if (p.exposure <= 0.01) {
    const before = p.shadeBank;
    p.shadeBank = Math.min(SL.SHADE_MAX, p.shadeBank + dt * 0.85);
    if (Math.floor(before) < Math.floor(p.shadeBank)) {
      SL.addFloater(g, p.x, p.y - 26, "+1s shade banked", "#2e6b34");
    }
  }
};
SL.spendShade = function (g) {
  const p = g.player;
  if (p.shadeVeil > 0 || p.shadeBank < 1.5) {
    SL.addFloater(g, p.x, p.y - 26, "need 1.5s banked shade", "#a33b2e");
    return false;
  }
  const spend = Math.min(p.shadeBank, 4.5);
  p.shadeBank -= spend;
  p.shadeVeil = spend;
  SL.sfxShade();
  SL.addFloater(g, p.x, p.y - 30, "SHADE VEIL " + spend.toFixed(1) + "s", "#2e6b34");
  return true;
};
