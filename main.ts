import fs from "node:fs";
import path from "node:path";

const entry = "My deploy went smoothly, which meant I'd shipped to the wrong environment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry + "\n", "utf8");
