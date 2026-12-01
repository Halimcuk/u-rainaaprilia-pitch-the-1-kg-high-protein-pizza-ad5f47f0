// Pitch the 1 kg High-Protein Pizza — make.fun entry
// Writes a single pitch text (1-600 chars) to <OUTPUT_DIR>/entry.txt
// Run: node main.ts   (OUTPUT_DIR defaults to /output)
// Note: keep the pitch between 450-550 chars so it stays punchy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string = process.env.OUTPUT_DIR || "/output";

const pitch: string =
  "One kilo of pizza. 128 grams of protein. Zero diet sadness. " +
  "Mix a high-protein dough from 300g bread flour, 200g Greek yogurt, " +
  "one egg and a pinch of salt. Knead, rest 20 minutes, stretch it thin. " +
  "Spread tomato sauce, then 150g low-fat mozzarella melting into " +
  "golden pools, 200g garlicky chicken breast and a pinch of oregano. " +
  "Bake at 220°C for 14 minutes in your home oven until the crust crackles " +
  "and the cheese bubbles. Each quarter packs 32g of protein. A whole pizza " +
  "that eats like a cheat meal and works like a gym meal. Make the kilo tonight.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), pitch, "utf8");
console.log(`Wrote ${pitch.length} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
