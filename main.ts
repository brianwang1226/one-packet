import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Packet, One Genius Upgrade: one kitchen-tested trick. Fry the dry
// noodle block in sesame oil until one side crisps, then drown it in broth —
// the same bite carries crunch and silk, so the bowl stops tasting instant.
const line = "Pan-fry the dry noodle block in sesame oil till one side crisps, drown it in broth — crunch and silk in one bite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
