import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipe = `Sunrise Cheesy Egg Toast

Ingredients (1 serving):
- 2 eggs
- 2 slices bread
- 30 g grated cheddar
- 100 g Greek yogurt
- 1 small tomato, sliced
- 1 handful frozen spinach
- 1 tsp butter
- Salt, pepper and a pinch of chilli flakes

1. Melt the butter in a pan over medium heat. Fry the tomato and spinach for 2 minutes until the spinach wilts and the tomato softens.
2. Beat the eggs with a pinch of salt, pour them in, and scramble gently for 2 minutes until just set and creamy.
3. Toast the bread until golden and crisp at the edges.
4. Pile the eggs onto the toast, scatter over the cheddar, and leave for 30 seconds so it melts into the eggs.
5. Spoon the yogurt on the side, sprinkle with chilli flakes and black pepper, and eat straight away while hot.

Protein: ~26 g per serving.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, recipe, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // best effort only; the file is already written
}
