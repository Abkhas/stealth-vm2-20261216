// Deterministic screenshot staging (?shot=1..4): real game state, mid-action,
// never a cold menu. Cover = round 5 near-miss with the seal/carry decision.
SL.stageShot = function (n) {
  const save = { unlocked: 8, best: 0, sealedTotal: 0, roundsDone: [0, 1, 2, 3] };
  let g;
  if (n === 1) { // COVER: Sunken Orangery, near miss, seal $210 vs carry $180x1.75
    g = SL.newGame(4, save);
    g.t = 42.8; g.heat = 26; g.podsTaken = 3;
    const p = g.player;
    p.x = 332; p.y = 302; p.sealed = 30; p.carried = 180; p.carriedItems = 3;
    p.shadeBank = 6.5; p.moving = true; p.exposure = 0;
    g.tools.counts = [2, 1, 1]; g.tools.active = 0;
    const mara = g.wardens[0];
    mara.x = 300; mara.y = 250; mara.angle = 0.55; mara.suspicion = 45;
    mara.state = "SEARCHING"; mara.lastSeen = { x: p.x, y: p.y };
    mara.speech = "Who's by the orchids?"; mara.speechT = 9;
    g.nearMiss = mara; g.nearMissT = 9;
    g.wardens[1].x = 612; g.wardens[1].y = 150; g.wardens[1].angle = 2.6;
    g.wardens[2].x = 140; g.wardens[2].y = 405; g.wardens[2].angle = -0.4;
    g.wardens[3].x = 600; g.wardens[3].y = 405; g.wardens[3].angle = 3.0;
    g.wardens[4].x = 368; g.wardens[4].y = 120; g.wardens[4].angle = 1.4;
    SL.addFloater(g, 332, 264, "NEAR MISS — in the shade", "#a33b2e");
    SL.addFloater(g, 120, 262, "SEALED $30 SAFE", "#2e6b34");
  } else if (n === 2) { // Hunting + shade veil crossing full sun
    g = SL.newGame(5, save);
    g.t = 68.4; g.heat = 58; g.podsTaken = 2;
    const p = g.player;
    p.x = 368; p.y = 150; p.sealed = 90; p.carried = 135; p.carriedItems = 2;
    p.shadeBank = 1.5; p.shadeVeil = 3.2; p.moving = true; p.exposure = 1;
    g.tools.counts = [1, 1, 0]; g.tools.active = 1;
    const w = g.wardens[0];
    w.x = 268; w.y = 118; w.angle = 0.25; w.suspicion = 82; w.state = "HUNTING";
    w.lastSeen = { x: p.x, y: p.y }; w.speech = "THERE! By the planters!"; w.speechT = 9;
    g.wardens[1].x = 620; g.wardens[1].y = 300; g.wardens[1].angle = 3.1; g.wardens[1].suspicion = 31; g.wardens[1].state = "SEARCHING";
    g.wardens[2].x = 130; g.wardens[2].y = 150; g.wardens[2].angle = 0.2;
    g.wardens[3].x = 500; g.wardens[3].y = 430; g.wardens[3].angle = -2.8;
    g.wardens[4].x = 180; g.wardens[4].y = 430; g.wardens[4].angle = 0.1;
    SL.addFloater(g, 368, 108, "SHADE VEIL 3.2s — crossing sun", "#14524e");
  } else if (n === 3) { // Sprinkler mask + rattle lure on gravel
    g = SL.newGame(3, save);
    g.t = 51.2; g.heat = 18; g.podsTaken = 3;
    g.sprinklerOn = true; g.sprinklerCycle = 22.5;
    const p = g.player;
    p.x = 250; p.y = 251; p.sealed = 150; p.carried = 60; p.carriedItems = 1;
    p.shadeBank = 4.0; p.moving = true; p.exposure = 0.45;
    g.tools.counts = [1, 0, 1]; g.tools.active = 0;
    g.decoy = { x: 560, y: 300, t: 3 };
    const w = g.wardens[0];
    w.x = 500; w.y = 330; w.angle = -0.7; w.state = "LURED"; w.lure = { x: 560, y: 300 };
    g.wardens[1].x = 150; g.wardens[1].y = 130; g.wardens[1].angle = 0.9;
    g.wardens[2].x = 640; g.wardens[2].y = 140; g.wardens[2].angle = 2.9;
    g.wardens[3].x = 420; g.wardens[3].y = 430; g.wardens[3].angle = 3.14;
    SL.addFloater(g, 250, 215, "SPRINKLERS MASK GRAVEL", "#3a6b8a");
  } else { // Round list over a live round 8
    g = SL.newGame(7, save);
    g.t = 12.0; g.showRounds = true;
    g.player.x = 368; g.player.y = 292; g.player.sealed = 210;
    g.player.carried = 180; g.player.carriedItems = 3; g.player.shadeBank = 7.5;
  }
  g.player.surface = SL.surfaceAt(g.level, g.player);
  g.noiseR = g.player.moving ? SL.noiseRadius(g.player.surface, false, g.sprinklerOn) : 0;
  return g;
};
