// Builds one round: planter cover, awning shade, sun patches, gravel/grass,
// priced seed pods, a shade vault to seal in, and the exit gate.
// Playfield is 736x500 in local coords; render offsets it into the canvas.
SL.PF = { x: 16, y: 64, w: 736, h: 500 };
SL.buildLevel = function (roundIdx) {
  const def = SL.CAMPAIGN[roundIdx];
  const rng = SL.makeRng(def.seed);
  const cover = [], shade = [], sun = [], gravel = [], grass = [], walls = [];
  // Planter beds: solid cover that blocks sight and movement.
  const beds = [
    [70, 60, 150, 44], [300, 50, 170, 44], [550, 60, 130, 44],
    [60, 190, 130, 48], [270, 180, 190, 48], [540, 190, 150, 48],
    [90, 330, 170, 46], [350, 340, 150, 46], [570, 330, 120, 46],
    [210, 440, 180, 36], [500, 445, 150, 36]
  ];
  beds.forEach(function (b, i) {
    const jx = (rng() - 0.5) * 18, jy = (rng() - 0.5) * 12;
    cover.push({ x: b[0] + jx, y: b[1] + jy, w: b[2], h: b[3], kind: i % 3 });
    walls.push(cover[cover.length - 1]);
  });
  // Awning shade: safe shadow you can bank. Sun patches: fast exposure.
  [[40, 120, 210, 62], [480, 118, 220, 62], [230, 252, 280, 66],
   [40, 392, 200, 60], [470, 392, 230, 60], [300, 8, 150, 40]].forEach(function (s) {
    shade.push({ x: s[0], y: s[1], w: s[2], h: s[3] });
  });
  [[255, 105, 220, 80], [60, 255, 160, 80], [525, 255, 190, 80], [255, 405, 210, 55]]
    .forEach(function (s) { sun.push({ x: s[0], y: s[1], w: s[2], h: s[3] }); });
  gravel.push({ x: 0, y: 238, w: 736, h: 26 }, { x: 352, y: 0, w: 30, h: 500 });
  grass.push({ x: 0, y: 452, w: 736, h: 48 }, { x: 0, y: 0, w: 736, h: 34 });
  const podSpots = [[120, 150], [620, 150], [370, 285], [140, 420], [640, 420], [370, 130], [90, 285], [660, 285]];
  const pods = [];
  for (let i = 0; i < def.pods + 2; i++) {
    const p = podSpots[(i * 3 + roundIdx) % podSpots.length];
    pods.push({ x: p[0], y: p[1], value: [45, 60, 75, 90, 55, 80][i % 6], taken: false,
      label: ["seed pod", "glass fig", "amber bulb", "rare cutting"][i % 4] });
  }
  return {
    def: def, cover: cover, walls: walls, shade: shade, sun: sun,
    gravel: gravel, grass: grass, pods: pods,
    vault: { x: 18, y: 268, w: 46, h: 46 },
    exit: { x: 682, y: 262, w: 44, h: 58 },
    start: { x: 52, y: 462 }
  };
};
