// Rounds checklist for the rail foot: cleared, current, locked.
SL.roundsChecklist = function (g) {
  return SL.CAMPAIGN.map(function (r, i) {
    return {
      label: (i + 1) + ". " + r.name,
      state: g.save.roundsDone.includes(i) ? "done" : (i === g.roundIdx ? "now" : "later"),
      wardens: r.wardens
    };
  });
};
SL.drawRoundsMini = function (ctx, g, x, y) {
  SL.roundsChecklist(g).forEach(function (row, i) {
    const cx = x + i * 28;
    ctx.fillStyle = row.state === "done" ? SL.THEME.green : (row.state === "now" ? SL.THEME.gold : "rgba(23,48,31,0.18)");
    ctx.beginPath(); ctx.arc(cx, y, 10, 0, 7); ctx.fill();
    SL.text(ctx, row.state === "done" ? "✓" : String(i + 1), cx, y + 4, 11,
      row.state === "later" ? "#5b6b4a" : "#fff8e2", true, "center");
  });
};
