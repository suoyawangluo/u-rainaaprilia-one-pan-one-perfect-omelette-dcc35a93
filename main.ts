// One Pan, One Perfect Omelette — the entry program (Node 22, standard library only).
// It writes one complete omelette recipe as plain text to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory comes from MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR, else
// the literal /output the kit's rules name. No environment secret is read:
// the recipe is a fixed text shipped in this file, and the program's job is
// to emit it byte for byte, check it against the gate (UTF-8 text, 1 to 1000
// characters, not only white space), and report its length.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `Brown-Butter Chive & Gruyere Omelette

For one: 3 large eggs, 1 tbsp cold water, 1/8 tsp salt, pinch of white pepper, 1 tbsp butter, 2 tbsp grated Gruyere, 1 tbsp snipped chives.

1. Whisk eggs with water, salt and pepper 20 seconds, until blended.
2. Heat a 20 cm nonstick pan on medium-low 1 minute. Melt butter 30 seconds until foaming and nutty.
3. Pour in the eggs. Stir for 20 seconds, then leave to set for 40 seconds.
4. When the top is just wet, scatter Gruyere and chives over, fold in thirds, slide onto a plate. Rest 30 seconds.

Variations: (1) Smoky tomato-feta: 2 tbsp crumbled feta, 2 tbsp chopped sun-dried tomatoes, pinch of smoked paprika. (2) Green garden: wilt some spinach in the butter, then add 2 tbsp goat cheese and lemon zest.

Tips: (1) Cold water, not milk, keeps eggs light. (2) Take the pan off the heat while the top still glistens; leftover heat finishes the eggs, never rubbery. (3) Stay medium-low: high heat browns the outside before the inside sets.`;

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const text = RECIPE.trim() + "\n";
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate: entry is ${chars} characters, must be 1 to 1000`);
  }
  if (!text.trim()) {
    throw new Error("gate: entry is only white space");
  }
  const path = join(dir, "entry.txt");
  writeFileSync(path, text, "utf8");
  return path;
}

let path: string;
try {
  path = writeEntry(outDir);
} catch (err) {
  // Local runs where /output is not writable fall back to ./output next to main.ts.
  if (outDir === "/output") {
    path = writeEntry(join(here, "output"));
  } else {
    throw err;
  }
}

const text = RECIPE.trim() + "\n";
console.log(`wrote ${path}: ${[...text].length} characters, ${Buffer.byteLength(text, "utf8")} bytes`);
