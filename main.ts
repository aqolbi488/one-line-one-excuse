import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We delayed again after our final boss unionized at 3am and demanded weekends off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
