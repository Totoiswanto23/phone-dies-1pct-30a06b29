import { mkdirSync, writeFileSync } from "node:fs";

// One-line joke about a phone dying at 1% battery:
// the goodbye text, typed one letter per second, cut off mid-word.
const joke =
  "At 1%, my phone let me type 'tell Mom I\u2014' before dying, so now she thinks I joined a cult.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
