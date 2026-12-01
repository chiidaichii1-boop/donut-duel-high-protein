// Donut Duel: The 1 kg High-Protein Recipe
// Entrypoint for make.fun competition
// u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
//
// The program writes one complete donut recipe to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 1000 characters, so the recipe
// is assembled from structured data and checked against that cap
// before it is written. Node 22 stdlib only.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Ingredient = {
  name: string;
  amount: number;
  unit: string;
  note?: string;
  proteinPer100: number; // grams of protein per 100 g (or per 100 ml) of this ingredient
};

// ---------------------------------------------------------------------------
// The dough: built on exactly 1 kg of high-protein flour.
// Baker's percentages are given against the flour weight so a beginner can
// scale the recipe up or down and still land on the same dough.
// ---------------------------------------------------------------------------
const FLOUR_G = 1000;

const ingredients: Ingredient[] = [
  { name: "high-protein flour", amount: 1000, unit: "g", proteinPer100: 12.5 },
  { name: "instant yeast", amount: 12, unit: "g", note: "1.2%", proteinPer100: 0 },
  { name: "sugar", amount: 120, unit: "g", note: "12%", proteinPer100: 0 },
  { name: "salt", amount: 15, unit: "g", note: "1.5%", proteinPer100: 0 },
  { name: "eggs", amount: 2, unit: "", note: "100 g", proteinPer100: 12 },
  { name: "milk", amount: 420, unit: "ml", note: "35 C", proteinPer100: 3.4 },
  { name: "soft butter", amount: 100, unit: "g", note: "10%", proteinPer100: 0.9 },
  { name: "vanilla", amount: 2, unit: "tsp", proteinPer100: 0 },
];

const EGG_WEIGHT_G = 100; // 2 large eggs, weighed without shell
const DONUT_COUNT = 24;

const steps: string[] = [
  "Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 8 min.",
  "Add butter bit by bit; knead 10 min until smooth and stretchy.",
  "Cover; proof 60 min at 28 C until doubled.",
  "Roll 1.5 cm thick, cut 8 cm rings, proof 30 min until puffy.",
  "Fry at 175 C, 90 sec a side, until golden; drain on a rack.",
];

const toppings: string[] = [
  "Vanilla glaze: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm.",
  "Cinnamon sugar: 100 g sugar, 2 tsp cinnamon; toss warm donuts to coat.",
];

const tips: string[] = [
  "Hold oil at 175 C: cooler soaks in greasy, hotter browns outside, raw inside.",
  "Don't over-proof: puffy and springy, not collapsed.",
  "Rest dough 10 min mid-knead: strong gluten relaxes, donuts stay soft.",
];

// ---------------------------------------------------------------------------
// Totals, computed from the ingredient table so the numbers in the text
// can never drift away from the recipe itself.
// ---------------------------------------------------------------------------
function doughWeightGrams(): number {
  let total = 0;
  for (const ing of ingredients) {
    if (ing.name === "eggs") total += EGG_WEIGHT_G;
    else if (ing.unit === "tsp") total += 0; // vanilla is flavouring, not dough weight
    else total += ing.amount;
  }
  return total;
}

function proteinGrams(): number {
  let total = 0;
  for (const ing of ingredients) {
    if (ing.name === "eggs") total += (EGG_WEIGHT_G * ing.proteinPer100) / 100;
    else if (ing.unit === "tsp") total += 0;
    else total += (ing.amount * ing.proteinPer100) / 100;
  }
  return total;
}

function formatIngredient(ing: Ingredient): string {
  const amount = ing.unit ? `${ing.amount} ${ing.unit}` : `${ing.amount}`;
  return ing.note ? `${amount} ${ing.name} (${ing.note})` : `${amount} ${ing.name}`;
}

function buildRecipe(): string {
  const dough = doughWeightGrams();
  const protein = Math.round(proteinGrams());
  const perDonut = (protein / DONUT_COUNT).toFixed(1);

  const lines: string[] = [];
  lines.push("1 KG HIGH-PROTEIN DONUTS: golden, pillowy, never greasy. Makes 24.");
  lines.push("");
  lines.push(
    `DOUGH (${dough} g): ${ingredients.map(formatIngredient).join(", ")}.`,
  );
  lines.push(
    `Protein ~${protein} g a batch, ${perDonut} g a donut.`,
  );
  lines.push("");
  lines.push(`METHOD: ${steps.map((s, i) => `${i + 1}. ${s}`).join(" ")}`);
  lines.push("");
  lines.push(
    `TOPPINGS: ${toppings.map((t, i) => `(${String.fromCharCode(97 + i)}) ${t}`).join(" ")}`,
  );
  lines.push("");
  lines.push(`TIPS: ${tips.map((t, i) => `${i + 1}. ${t}`).join(" ")}`);
  return lines.join("\n");
}

function main(): void {
  // Inputs live in $MAKEFUN_INPUT_DIR (fallback /input). This recipe is
  // fixed — no input file is required — so a missing or empty input dir
  // is fine, and any files present are ignored so a stray input can
  // never change the output.
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  if (existsSync(inputDir)) {
    void readdirSync(inputDir);
  }
  const recipe = buildRecipe();
  const chars = [...recipe].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, recipe, "utf8");
  console.log(`Wrote ${outPath} (${chars} characters, ${doughWeightGrams()} g dough).`);
}

main();
