// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry (program/v1).
// Writes one 1–2 sentence ETH call for the next trading day to /output/entry.txt.
// Deterministic by construction: fixed text, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "ETH surges from $1,433 past $1,518 tomorrow as the Fed's rate cut ignites a short squeeze off the $1,247 capitulation low. Invalid if ETH prints below $1,407.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
