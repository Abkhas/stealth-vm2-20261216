// Priced loot: every pod shows its price and the heat it adds to your back.
SL.nearestPod = function (g) {
  let best = null, bd = 34;
  for (const pod of g.level.pods) {
    if (pod.taken) continue;
    const d = SL.dist(g.player, pod);
    if (d < bd) { bd = d; best = pod; }
  }
  return best;
};
SL.takePod = function (g, pod) {
  const p = g.player;
  pod.taken = true;
  p.carried += pod.value;
  p.carriedItems += 1;
  SL.addHeat(g, 4, "carrying " + p.carriedItems + " pods");
  SL.addFloater(g, pod.x, pod.y - 22,
    "+" + SL.money(pod.value) + " " + pod.label + " · carry x" +
    SL.carryMultiplier(p.carriedItems).toFixed(2) + " · heat +4%", "#8a5a12");
  SL.sfxSeal();
};
SL.podsLeft = function (g) { return g.level.pods.filter(function (p) { return !p.taken; }).length; };
