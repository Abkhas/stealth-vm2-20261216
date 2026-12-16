// Warden barks: suspicion made readable in the playfield, not just a meter.
SL.BARKS = {
  curious: ["Who's by the orchids?", "A shadow moved…", "Mind the gravel, eh?"],
  searching: ["Come out of the shade!", "I saw a satchel glint!", "Check the awnings!"],
  hunting: ["THERE! By the planters!", "Drop the pods!", "Ring the noon bell!"],
  lost: ["…only leaves.", "Heat playing tricks.", "Back to my round."]
};
SL.bark = function (w, kind, rng) {
  w.speech = SL.pick(rng || Math.random, SL.BARKS[kind]);
  w.speechT = 2.6;
};
SL.stepSpeech = function (g, dt) {
  for (const w of g.wardens) if (w.speechT > 0) w.speechT -= dt;
};
