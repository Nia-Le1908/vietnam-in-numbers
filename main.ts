// Vietnam in Numbers — the hand-in program (Node 22, standard library only).
//
// The site itself is plain static files in app/: an index page, four
// script files with one job each (data, charts, views, routing) and a
// stylesheet. Nothing it loads comes from the network, and there is no
// build step — any static server can serve app/ as its root.
//
// This program copies app/ and screenshots/ beside this file into the
// output directory (/output in the grader, or MAKEFUN_OUTPUT_DIR when
// run by hand) and writes /output/dossier.json with the vendored
// make.fun library, so the judge reads exactly what the site is.
// vendor/makefun-frontend.ts is the kit's copy and is left untouched:
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The scorer's own caps, from the kit's reference/gate.json: the text
// cap shapes the dossier's bytes; the other limits refuse an entry the
// scorer would refuse (more than 4 screenshots, one over 256 KiB, app/
// over 993 entries or 16 MiB — app/ shares /output's 1,000-entry cap
// with screenshots/ and dossier.json, so it stays well inside).
const DOSSIER = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree(join(root, 'app'), join(out, 'app'));
copyTree(join(root, 'screenshots'), join(out, 'screenshots'));

writeFileSync(join(out, 'dossier.json'), buildDossier(out, DOSSIER));
