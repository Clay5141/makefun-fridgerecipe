// Fridge Raid Breakfast — main.ts (Node 22, standard library only).
//
// Writes one complete recipe text to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is fully deterministic: the same fixed text is written on
// every run, so two runs produce byte-identical files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const RECIPE = `Smoky Cheddar Oat-Egg Skillet

One pan, ten minutes: creamy savoury oats, soft-scrambled eggs, wilted spinach and melted cheddar, finished with cool yogurt and hot sauce.

Ingredients (serves 1)
- 50g rolled oats
- 2 eggs
- 30g mature cheddar, grated
- 30g spinach (fresh, or one frozen block)
- 100g Greek yogurt
- 150ml water and 50ml milk
- 1 tsp oil, 1/2 tsp smoked paprika, salt and pepper, hot sauce to taste

Method
1. Heat the oil in a pan over medium heat. Add the oats, water, milk, spinach and a pinch of salt; simmer 3 minutes, stirring, until thick and creamy.
2. Stir in the paprika, push the oats aside, crack in the eggs and scramble 1-2 minutes until just set.
3. Fold in the cheddar until melted, then season with salt and pepper.
4. Serve with the yogurt on the side and hot sauce on top.

About 8 minutes, one pan. Roughly 35g protein per serving.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
