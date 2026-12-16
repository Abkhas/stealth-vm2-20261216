// On-site timers: sprinklers hiss on a cycle and mask footsteps;
// the noon bell counts down. Both are shown in the rail, both are learnable.
SL.stepSprinkler = function (g, dt) {
  g.sprinklerCycle = (g.sprinklerCycle + dt) % 26;
  const was = g.sprinklerOn;
  g.sprinklerOn = g.sprinklerCycle > 19; // 7s of hiss every 26s
  if (g.sprinklerOn && !was) SL.addFloater(g, 368, 40, "SPRINKLERS — steps masked", "#3a6b8a");
  g.bellIn = Math.max(0, 240 - g.t);
};
SL.sprinklerLabel = function (g) {
  return g.sprinklerOn ? "HISSING · MASKS " + (26 - g.sprinklerCycle).toFixed(1) + "s"
    : "in " + (19 - g.sprinklerCycle).toFixed(0) + "s";
};
