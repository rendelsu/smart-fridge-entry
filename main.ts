import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
const text = "Family chat: fourth 2 AM opening, barefoot in my cold glow — I'm not a fridge anymore, I'm a studio apartment with rent due in leftovers.";
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, "utf8");
