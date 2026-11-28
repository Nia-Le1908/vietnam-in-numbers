// Vietnam in Numbers, round 3 — the program that hands the site in.
// It copies app/ and screenshots/ from beside this file into the output
// directory and writes output/dossier.json with the vendored make.fun
// library, which is the summary the judge reads. Node 22, standard library
// only; no network, no build step. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { cp, mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

async function handIn() {
  const root = dirname(fileURLToPath(import.meta.url));
  const target = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  // Fail loudly instead of handing in a half-empty output if a source
  // directory is missing (a silent cp of a missing dir would pass unnoticed).
  for (const dir of ["app", "screenshots"]) await stat(resolve(root, dir));
  await mkdir(target, { recursive: true });
  await cp(resolve(root, "app"), resolve(target, "app"), { recursive: true });
  await cp(resolve(root, "screenshots"), resolve(target, "screenshots"), { recursive: true });
  const dossier = buildDossier(target, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  await writeFile(resolve(target, "dossier.json"), dossier);
  return dossier.length;
}

const bytes = await handIn();
console.log(`dossier.json written (${bytes} bytes)`);
