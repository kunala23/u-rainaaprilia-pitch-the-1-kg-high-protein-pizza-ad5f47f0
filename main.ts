// Pitch the 1 kg High-Protein Pizza — make.fun entry (program/v1).
// Writes one short pitch text to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space. The program runs with no network and no secrets:
// everything it needs is the pitch below, written into this file.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = `One kilo of pizza, about 140 grams of protein — no chalky compromise.

The dough does the lifting: 250 g strong flour kneaded with 150 g Greek yoghurt and 100 g cottage cheese, so the base brings protein before toppings land. Rolled thin, baked at 240°C, it blisters and stays crisp.

On top: 100 g passata, 150 g mozzarella, 120 g chicken, 60 g turkey pepperoni, mushrooms, peppers. The whole kilo lands at about 140 g of protein — and still tastes like pizza night.

Shop-bought, one tray, 25 minutes in a home oven. Bake it once: pizza night stops being the cheat meal, becomes meal prep.`;

function main(): void {
  const text = PITCH.trim();
  const length = [...text].length;
  if (length < 1 || length > 600) {
    throw new Error(`pitch must be 1-600 characters, got ${length}`);
  }
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
    console.log(`wrote /output/entry.txt (${length} characters)`);
  } catch (err) {
    // Local runs outside the grading sandbox may not have /output.
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", text, "utf8");
    console.log(`wrote output/entry.txt (${length} characters)`);
  }
}

main();
