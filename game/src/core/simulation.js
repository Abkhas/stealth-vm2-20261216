// Game state + fixed-step simulation. Own engine, no libraries.
SL.newGame = function (roundIdx, save) {
  const level = SL.buildLevel(roundIdx);
  let nameOffset = 0;
  for (let i = 0; i < roundIdx; i++) nameOffset += SL.CAMPAIGN[i].wardens;
  const wardens = [];
  for (let i = 0; i < level.def.wardens; i++) wardens.push(SL.makeWarden(roundIdx, i, nameOffset));
  return {
    roundIdx: roundIdx, level: level, wardens: wardens,
    player: SL.makePlayer(level.start), tools: SL.makeTools(),
    save: save || SL.loadSave(), t: 0, heat: 12, heatWhy: "", bellRung: false,
    podsTaken: 0, caughtCount: 0, floaters: [], motes: SL.makeMotes(SL.makeRng(99 + roundIdx)),
    nearMiss: null, nearMissT: 0, recovered: null, recoveredT: 0,
    sprinklerCycle: 12, sprinklerOn: false, bellIn: 240, noiseR: 0,
    decoy: null, flash: 0, paused: false, won: false, winLine: "", score: 0,
    showRounds: false, title: false
  };
};
SL.stepGame = function (g, dt) {
  if (g.paused || g.won || g.title) return;
  g.t += dt;
  const p = g.player;
  const mv = SL.moveVector();
  p.sneaking = !!(SL.keys["shift"]);
  p.moving = mv.moving;
  if (mv.moving) {
    p.angle = Math.atan2(mv.y, mv.x);
    const v = SL.playerSpeed(p);
    p.x += mv.x * v * dt; p.y += mv.y * v * dt;
    SL.collide(g.level, p, p.r);
  }
  p.exposure = SL.exposureAt(g.level, p);
  SL.stepShadeBank(g, dt);
  SL.stepSprinkler(g, dt);
  SL.stepNoise(g, dt);
  for (const w of g.wardens) SL.stepWarden(g, w, dt);
  SL.stepDetection(g, dt);
  SL.stepSpeech(g, dt);
  SL.stepRecovery(g, dt);
  SL.stepFloaters(g, dt);
  if (g.heat > 0 && !SL.anyHunting(g)) g.heat = Math.max(8, g.heat - dt * 0.35);
};
SL.interact = function (g) {
  const p = g.player;
  const pod = SL.nearestPod(g);
  if (pod) { SL.takePod(g, pod); g.podsTaken += 1; return; }
  if (SL.dist(p, { x: g.level.vault.x + 23, y: g.level.vault.y + 23 }) < 52) { SL.sealPods(g); return; }
  if (SL.dist(p, { x: g.level.exit.x + 22, y: g.level.exit.y + 29 }) < 56) { SL.tryExit(g); return; }
  SL.addFloater(g, p.x, p.y - 26, "nothing here — pods, vault, gate", "#7a6a3a");
};
SL.drawGame = function (ctx, g) {
  ctx.fillStyle = "#17301f"; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = "#f6ecc9"; ctx.fillRect(8, 6, 1008, 628);
  SL.drawHeader(ctx, g);
  SL.drawPlayfield(ctx, g);
  SL.drawRail(ctx, g);
  SL.drawFooter(ctx, g);
  SL.drawOverlay(ctx, g);
  if (g.title) SL.drawTitle(ctx, g);
};
