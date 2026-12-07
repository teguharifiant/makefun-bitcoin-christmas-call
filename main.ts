// Christmas Day Bitcoin Call — entry program.
// Writes one fixed, deterministic English analysis to /output/entry.txt.
// Facts are hard-coded from 7 December 2026 market data (CoinGecko, Binance,
// Reuters); no network, no dynamic dates, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades near $47,000 on 7 December 2026, up 6-7% in 24 hours after a weekend low near $40,953. It is down about 37% in 30 days from $74,821 on 8 November. The Fear & Greed Index reads 8, extreme fear, yet 24h volume near $46B shows a liquid rebound.

The driver is macro risk: Reuters reported on 7 December that AI-encryption fears pressured markets: Nasdaq -2.37%, S&P 500 -1.47% that day. Bitcoin fell with equities, so it should recover with them if the fear fades.

Christmas Day call, 25 December 2026: $44,000, range $38,000-$52,000, confidence about 55%. Assumes the scare fades, equities stabilise, and the bounce holds above $41,000. Wrong if BTC closes below $40,953 or the Nasdaq falls another 5% before Christmas: either points to $35,000 or lower.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.OUTPUT_DIR ||
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
