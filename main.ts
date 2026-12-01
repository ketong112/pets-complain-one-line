import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain, One Line, One Laugh — make.fun entry.
// A dog's complaint, in the dog's own voice: the human leaves for eight
// hours, comes home smelling of other dogs, and still expects loyalty.
const ENTRY =
  "You leave for eight hours, come back smelling of other dogs, and expect ME to be the loyal one?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
