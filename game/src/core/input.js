// Keyboard + mouse state. WASD/arrows move, Shift sneak, E interact,
// Space spend banked shade, 1-3 tools, click aim/throw, P pause, R restart, L rounds.
SL.keys = {};
SL.mouse = { x: 512, y: 320, clicked: false };
SL.bindInput = function (canvas, onKey) {
  window.addEventListener("keydown", function (e) {
    SL.keys[e.key.toLowerCase()] = true;
    if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(e.key.toLowerCase())) e.preventDefault();
    onKey(e.key.toLowerCase());
  });
  window.addEventListener("keyup", function (e) { SL.keys[e.key.toLowerCase()] = false; });
  canvas.addEventListener("mousemove", function (e) {
    const r = canvas.getBoundingClientRect();
    SL.mouse.x = (e.clientX - r.left) * 1024 / r.width;
    SL.mouse.y = (e.clientY - r.top) * 640 / r.height;
  });
  canvas.addEventListener("mousedown", function () { SL.mouse.clicked = true; });
};
SL.moveVector = function () {
  const k = SL.keys;
  let x = 0, y = 0;
  if (k["a"] || k["arrowleft"]) x -= 1;
  if (k["d"] || k["arrowright"]) x += 1;
  if (k["w"] || k["arrowup"]) y -= 1;
  if (k["s"] || k["arrowdown"]) y += 1;
  const m = Math.hypot(x, y) || 1;
  return { x: x / m, y: y / m, moving: x !== 0 || y !== 0 };
};
