// Tiny WebAudio blips: footsteps, near-miss sting, seal chime, alarm bell.
SL.audio = { ctx: null, muted: false };
SL.beep = function (freq, dur, type, gain) {
  if (SL.audio.muted) return;
  try {
    if (!SL.audio.ctx) SL.audio.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = SL.audio.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch (e) { /* audio is optional */ }
};
SL.sfxStep = function (loud) { SL.beep(loud ? 180 : 320, 0.05, "triangle", loud ? 0.04 : 0.015); };
SL.sfxNearMiss = function () { SL.beep(880, 0.18, "sine", 0.06); SL.beep(1174, 0.22, "sine", 0.04); };
SL.sfxSeal = function () { SL.beep(660, 0.12, "sine", 0.05); SL.beep(990, 0.2, "sine", 0.05); };
SL.sfxBell = function () { SL.beep(1568, 0.5, "sine", 0.07); };
SL.sfxShade = function () { SL.beep(440, 0.25, "sine", 0.04); };
