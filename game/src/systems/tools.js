// Priced tools, bought from your sealed take: a decoy, a mist, a shade cloth.
SL.TOOLS = [
  { id: "seedpod", name: "Seed-pod rattle", price: 30, desc: "Click: toss it — the clatter lures a warden." },
  { id: "mist", name: "Mist flask", price: 120, desc: "Click: mist hides you 5s, wherever you stand." },
  { id: "cloth", name: "Shade cloth", price: 75, desc: "Click: plant portable shade that banks seconds." }
];
SL.makeTools = function () { return { counts: [2, 0, 1], active: 0 }; };
SL.buyOrUseTool = function (g, idx, aim) {
  const tool = SL.TOOLS[idx], p = g.player;
  g.tools.active = idx;
  if (g.tools.counts[idx] <= 0) {
    if (p.sealed >= tool.price) {
      p.sealed -= tool.price; g.tools.counts[idx] += 1;
      SL.addFloater(g, p.x, p.y - 26, "bought " + tool.name + " −" + SL.money(tool.price), "#8a5a12");
    } else {
      SL.addFloater(g, p.x, p.y - 26, tool.name + " costs " + SL.money(tool.price) + " sealed", "#a33b2e");
    }
    return;
  }
  g.tools.counts[idx] -= 1;
  if (tool.id === "seedpod") {
    let lured = 0;
    for (const w of g.wardens) {
      if (SL.dist(w, aim) < 190 && w.state !== "HUNTING") { w.state = "LURED"; w.lure = { x: aim.x, y: aim.y }; w.pauseT = 0; lured++; }
    }
    g.decoy = { x: aim.x, y: aim.y, t: 3 };
    SL.addFloater(g, aim.x, aim.y - 18, lured ? "rattle lures " + lured : "rattle — no one heard", "#8a5a12");
    SL.sfxStep(true);
  } else if (tool.id === "mist") {
    p.shadeVeil = Math.max(p.shadeVeil, 5);
    SL.addFloater(g, p.x, p.y - 30, "MIST VEIL 5.0s", "#3a6b8a");
  } else if (tool.id === "cloth") {
    g.level.shade.push({ x: aim.x - 42, y: aim.y - 30, w: 84, h: 60, planted: true });
    SL.addFloater(g, aim.x, aim.y - 18, "shade cloth planted — bank here", "#2e6b34");
  }
};
