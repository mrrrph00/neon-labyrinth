// Neon Labyrinth — procedurally generated neon mazes with a marked exit
// portal, a minimap that fills as you explore, a live timer and move
// counter, hint paths, mouse click-to-walk, and escalating levels.
// This entrypoint copies the playable game and its screenshots into the
// output directory and writes a dossier describing them.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "game"), join(out, "dashboard"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

const shots = readdirSync(join(root, "screenshots"))
  .filter((name) => name.endsWith(".png"))
  .sort()
  .map((name) => `screenshots/${name}`);
const dossier = {
  title: "Neon Labyrinth",
  summary:
    "A complete maze game: neon procedurally generated mazes, a pulsing marked exit portal, " +
    "a minimap that fills as you explore, timer, move counter, explored percentage, " +
    "hint path, click-to-walk mouse control, and escalating levels.",
  game: "game/index.html",
  screenshots: shots,
  controls: "Arrow keys / WASD to move, mouse click to walk, H for a hint path, R to restart the level.",
  features: [
    "Procedural maze generation, larger every level",
    "Marked exit portal with a flag",
    "Minimap that fills as you explore",
    "Live timer, move counter and explored percentage",
    "Hint path that costs moves",
  ],
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("Neon Labyrinth dossier written to", out);
