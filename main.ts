import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pan, One Perfect Omelette — writes the complete recipe to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
// This text is 995 characters including its trailing newline.

const RECIPE = `ONE PAN, ONE PERFECT OMELETTE (1 serving, 5 min)

YOU NEED: 3 large eggs, room temp; 1 tbsp (15 ml) cold water; 1/4 tsp salt; pinch of pepper; 1 tbsp (14 g) butter; 30 g grated Gruyère; 2 tbsp chives.

METHOD
1. Whisk eggs, water, salt, pepper 20 seconds until uniform.
2. Melt butter in a 20 cm pan over medium-low heat, 30 seconds, until foaming.
3. Add eggs; stir 15–20 seconds until soft curds form and the top is still wet.
4. Scatter cheese and chives over half; cook 30 seconds until just set and glossy.
5. Tilt pan, fold in half, slide onto a plate. Serve at once.

VARIATIONS
• Mediterranean: feta for Gruyère, plus 2 tbsp sun-dried tomatoes and oregano.
• Mushroom & thyme: sauté 50 g mushrooms in the butter 2 minutes first.

TIPS: FLUFFY, GOLDEN, NEVER RUBBERY
1. Water in the eggs steams as they cook, puffing them light.
2. Take the pan off the heat while the top is still wet — it finishes on the plate.
3. Medium-low heat, under 3 minutes: high heat is what makes eggs rubbery.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  console.error(`Recipe is ${RECIPE.length} characters; the gate needs 1 to 1000.`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
