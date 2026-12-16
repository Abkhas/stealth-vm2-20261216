// Campaign progress in localStorage: unlocked rounds, best score, seals kept.
SL.saveKey = "shadeledger-v1";
SL.loadSave = function () {
  try {
    const raw = localStorage.getItem(SL.saveKey);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fresh save */ }
  return { unlocked: 1, best: 0, sealedTotal: 0, roundsDone: [] };
};
SL.storeSave = function (save) {
  try { localStorage.setItem(SL.saveKey, JSON.stringify(save)); } catch (e) { /* ignore */ }
};
SL.recordRoundWin = function (save, roundIdx, score, sealed) {
  if (!save.roundsDone.includes(roundIdx)) save.roundsDone.push(roundIdx);
  save.unlocked = Math.max(save.unlocked, Math.min(8, roundIdx + 2));
  save.best = Math.max(save.best, score);
  save.sealedTotal += sealed;
  SL.storeSave(save);
};
