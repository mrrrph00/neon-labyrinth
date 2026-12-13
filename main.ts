// Neon Labyrinth — a complete maze game: procedurally generated neon mazes,
// a marked exit portal, a minimap that fills as you explore, a live timer
// and move counter, hint paths, mouse click-to-walk, and escalating levels.
// The grader runs this file: it copies game/ and screenshots/ into the
// output directory and writes dossier.json with buildDossier.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-board.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "game"), join(out, "dashboard"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));
writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 65536 }));
console.log("Neon Labyrinth dossier written to", out);
