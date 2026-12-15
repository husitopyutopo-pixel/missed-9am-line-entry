// Dodge the alarm clock and traffic excuses completely: the
// culprit here is an elevator with a sense of occasion, which
// makes the absence feel lived rather than invented on the spot.
// Voice check: apologetic first, absurd second, so it reads like
// a real message someone typed while still slightly out of breath.
// Gate check: one fixed line plus a trailing newline stays under
// the 120-character ceiling and is never blank or whitespace.
// Determinism check: no clock, randomness, network, or input is
// read here, so every run writes exactly the same entry text.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed the 9 AM call — my elevator retired between floors today and I was its farewell passenger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
