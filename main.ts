// Smoky Bean & Egg Breakfast Burrito — entry for the Fridge Raid Breakfast contest.
// The program writes the full recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const lines: string[] = [
  "Smoky Bean & Egg Breakfast Burrito",
  "Smoky cumin beans, soft scrambled eggs and melty cheese, crisped in one pan.",
  "",
  "Ingredients (serves 1):",
  "- 2 eggs",
  "- 1 large flour tortilla wrap",
  "- 1/2 tin black beans (120g), drained and rinsed",
  "- 30g grated cheddar",
  "- 2 tbsp salsa or hot sauce",
  "- a small handful of spinach (20g)",
  "- 1 tsp cooking oil",
  "- a pinch each of ground cumin, salt and black pepper",
  "",
  "Steps:",
  "1. Warm the beans with the cumin and a splash of water, mash lightly, tip into a bowl.",
  "2. Wipe the pan, heat the oil and scramble the eggs with salt and pepper until just set.",
  "3. Warm the tortilla in the dry pan for 20 seconds a side.",
  "4. Layer beans, eggs, cheese, spinach and salsa down the middle.",
  "5. Fold the sides in and roll it up tight.",
  "6. Return seam-side down to the hot pan for 1 minute to seal and crisp. Eat straight away.",
  "",
  "Protein: ~30g per serving (eggs ~12g, beans ~9g, cheese ~7g, wrap ~4g).",
  "Cost: about $1.30. Time: 10 minutes. One pan + hob.",
];

const text = lines.join("\n");

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort here; the content is already written.
}
