// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { hex, NamedCollection, party, puzzle } from "../../../src/index.ts";

export default new NamedCollection("mismatch", party("Outside"), {
  puzzles: [
    puzzle({
      id: "mismatch/first",
      chain: "bitcoin",
      address: "1BoatSLRHtKNngkdXEeobR76b53LETtpyT",
      sourceUrl: "https://example.com/mismatch",
      startedAt: "2026-01-01 00:00:00",
      key: hex("0000000000000000000000000000000000000000000000000000000000000001", 1),
    }),
  ],
});
