// SHADELEDGER campaign: 8 named rounds in a noon glasshouse, 34 wardens total.
// Shade is the currency: bank it standing in shadow, spend it to cross sun.
SL.CAMPAIGN = [
  { name: "The Seedling Rows", wardens: 3, par: 75, pods: 2, seed: 1101, note: "Learn the awning shade." },
  { name: "The Fern Arcade", wardens: 3, par: 90, pods: 2, seed: 2202, note: "Gravel talks. Grass does not." },
  { name: "The Orchid Gallery", wardens: 4, par: 105, pods: 3, seed: 3303, note: "Seal early, or carry hot." },
  { name: "The Palm Court", wardens: 4, par: 115, pods: 3, seed: 4404, note: "Sprinklers mask your steps." },
  { name: "The Sunken Orangery", wardens: 5, par: 130, pods: 3, seed: 5505, note: "Bank shade before the crossing." },
  { name: "The Vine Cloister", wardens: 5, par: 140, pods: 4, seed: 6606, note: "Two wardens share one round." },
  { name: "The Glass Nave", wardens: 5, par: 155, pods: 4, seed: 7707, note: "Noon moves the shade lines." },
  { name: "The Noon Vault", wardens: 5, par: 170, pods: 4, seed: 8808, note: "Carry it all, or seal and live." }
];
SL.TOTAL_WARDENS = SL.CAMPAIGN.reduce(function (a, r) { return a + r.wardens; }, 0);
SL.WARDEN_NAMES = ["MARA", "TOMAS", "IVY", "BRUNO", "SABLE", "OTTO", "LINA", "FELIX",
  "ROSA", "HUGO", "NINA", "EZRA", "CLARA", "MILO", "ADA", "SILAS", "VERA", "JONAS",
  "MIRA", "LEO", "TESS", "AMOS", "LUCIA", "REN", "OPAL", "DARIO", "Faye".toUpperCase(),
  "KODA", "INES", "RUE", "ALDO", "MAY", "ORIN", "PETRA"];
SL.ROOMS = ["SEEDLINGS", "FERNS", "ORCHIDS", "PALMS", "ORANGERY", "CLOISTER", "NAVE", "VAULT",
  "POTTING SHED", "CISTERN", "TRELLIS", "HOTHOUSE"];
