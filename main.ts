// Kitchen Perfumery entry: beginner Black Opium-inspired recipe.
// Draft notes: coffee and vanilla must lead, so they get the largest
// shares. All eight public notes appear once, nothing invented.
// Alternative considered: vanillin powder instead of vanilla absolute
// (cheaper, but absolute reads more like a real fragrance material).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Black Opium-inspired kitchen perfume, 30 g batch (about 35 ml, 19% fragrance)
Weigh into a clean glass bottle on a 0.1 g scale:
Coffee absolute 1.5 g
Vanilla absolute 1.2 g
Jasmine absolute 0.6 g
Orange blossom absolute 0.5 g
Pear accord, 10% in alcohol 0.6 g
Pink pepper essential oil 0.2 g
Patchouli essential oil 0.6 g
Atlas cedarwood oil 0.5 g
Perfumer's alcohol (96% ethanol) 24.3 g
Total 30.0 g.
1. Add alcohol first, then oils and absolutes. Warm the bottle in lukewarm water 5 minutes if absolutes are thick, never over a flame.
2. Cap and shake 1 minute until clear. If cloudy, rest overnight and shake again.
3. Label with the date. Macerate 3 weeks in a cool dark cupboard, shaking daily; the coffee-vanilla rounds out. Rest 2 more days before use.
4. Patch test first: dab a drop inside the elbow, wait 24 hours. Use only if no redness or itching; stop if irritation occurs.
Flammable: keep from flames, eyes and children. Spray lightly; do not ingest.`;

// Revision: guard the gate limits and re-check the batch maths in code,
// so a later wording tweak cannot silently break the 1000-char cap or
// make the ingredient grams stop summing to the stated 30.0 g total.
const ingredientGrams: Record<string, number> = {
  "coffee absolute": 1.5,
  "vanilla absolute": 1.2,
  "jasmine absolute": 0.6,
  "orange blossom absolute": 0.5,
  "pear accord (10% in alcohol)": 0.6,
  "pink pepper oil": 0.2,
  "patchouli oil": 0.6,
  "atlas cedarwood oil": 0.5,
  "perfumer's alcohol": 24.3,
};
const totalGrams = Object.values(ingredientGrams).reduce((a, b) => a + b, 0);
if (Math.abs(totalGrams - 30.0) > 1e-9) {
  throw new Error(`ingredient grams sum to ${totalGrams}, expected 30.0`);
}
const fragranceGrams = totalGrams - ingredientGrams["perfumer's alcohol"];
const loadPercent = (fragranceGrams / totalGrams) * 100;
if (loadPercent < 15 || loadPercent > 25) {
  throw new Error(`fragrance load ${loadPercent}% outside 15-25%`);
}
if (recipe.trim().length === 0) throw new Error("entry text is empty");
if (recipe.length > 1000) {
  throw new Error(`entry text is ${recipe.length} chars, limit is 1000`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || "/", { recursive: true });
writeFileSync(outPath, recipe, "utf8");
console.log(
  `wrote ${recipe.length} characters, ${totalGrams.toFixed(1)} g batch, ` +
    `${loadPercent.toFixed(0)}% fragrance load, to ${outPath}`,
);
