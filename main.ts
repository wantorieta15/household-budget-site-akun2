// main.ts — RencanaKeluarga (Akun 2, best-household-budget-site-20261126-1457).
// Situs statis di app/ (HTML + CSS + modul JS, tanpa build step, tanpa network).
// Program ini menyalin app/ dan screenshots/ ke direktori output lalu menulis
// dossier.json memakai buildDossier dari vendor/makefun-frontend.ts (salinan
// kit yang tidak diubah). Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas diambil dari aturan bounty: teks dossier maks 160 KiB, maks 4 screenshot
// @ 256 KiB, app/ maks 993 entri dan 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
