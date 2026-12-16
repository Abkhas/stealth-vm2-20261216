// Boot, loop, and key handling. ?shot=N stages a screenshot state.
(function () {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const params = new URLSearchParams(location.search);
  const shot = parseInt(params.get("shot") || "0", 10);
  let g = shot >= 1 && shot <= 4 ? SL.stageShot(shot) : SL.newGame(0);
  if (!shot) g.title = true;
  SL.bindInput(canvas, function (key) {
    if (g.title && (key === "enter" || key === " ")) { g.title = false; return; }
    if (key === "p" || key === "escape") g.paused = !g.paused;
    else if (key === "r") { const idx = g.roundIdx; g = SL.newGame(idx, g.save); }
    else if (key === "l") g.showRounds = !g.showRounds;
    else if (key === "e" && !g.paused && !g.won) SL.interact(g);
    else if (key === " " && !g.paused && !g.won) SL.spendShade(g);
    else if (key === "enter" && g.won) g = SL.newGame(Math.min(7, g.roundIdx + 1), g.save);
    else if (["1", "2", "3"].includes(key)) g.tools.active = parseInt(key, 10) - 1;
    else if (key === "m") SL.audio.muted = !SL.audio.muted;
  });
  let last = performance.now(), acc = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (SL.mouse.clicked) {
      SL.mouse.clicked = false;
      if (g.title) g.title = false;
      else if (!g.paused && !g.won) {
        const aim = { x: SL.mouse.x - SL.PF.x, y: SL.mouse.y - SL.PF.y };
        if (aim.x >= 0 && aim.y >= 0 && aim.x <= SL.PF.w && aim.y <= SL.PF.h) {
          SL.buyOrUseTool(g, g.tools.active, aim);
        }
      }
    }
    if (!shot) {
      acc += dt;
      while (acc >= 1 / 60) { SL.stepGame(g, 1 / 60); acc -= 1 / 60; }
    }
    SL.drawGame(ctx, g);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__shadeledger = function () { return g; };
})();
