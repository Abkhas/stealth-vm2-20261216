// A warden: named, on a learnable round, with a vision cone and suspicion.
SL.makeWarden = function (roundIdx, slot, nameOffset) {
  const pts = SL.makePatrol(roundIdx, slot);
  return {
    name: SL.WARDEN_NAMES[(nameOffset + slot) % SL.WARDEN_NAMES.length],
    x: pts[0].x, y: pts[0].y, r: 11, angle: 0,
    pts: pts, wp: 1, pauseT: 0, speed: 44 + slot * 3,
    suspicion: 0, state: "ON ROUNDS", // ON ROUNDS | SEARCHING | HUNTING | LURED
    lastSeen: null, searchT: 0, lure: null, speech: "", speechT: 0,
    coneRange: 148, coneHalf: 0.52
  };
};
SL.wardenLabel = function (w) {
  if (w.state === "HUNTING") return "HUNTING " + Math.round(w.suspicion) + "%";
  if (w.state === "SEARCHING") return "SEARCHING " + Math.round(w.suspicion) + "%";
  if (w.state === "LURED") return "LURED";
  return "ON ROUNDS";
};
