import { mkdirSync, writeFileSync } from "node:fs";

// One sharp ETH call for the next trading day:
// direction (down to a named target), one checkable catalyst
// (a second straight day of U.S. spot ETH ETF net outflows),
// and one exact invalidation price.
const call =
  "ETH drops to $1,360 tomorrow after a second straight day of net outflows from U.S. spot ETH ETFs breaks the $1,407 low; this call is wrong if ETH closes above $1,468.";

if (call.length < 1 || call.length > 240) {
  throw new Error(`call must be 1-240 characters, got ${call.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
console.log(call);
