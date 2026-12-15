// Atelier des Merveilles — spot-the-difference entrypoint.
// Rebuilt after the competition opened: three painted scenes
// (Sunny Cottage, Harbour Dusk, Winter Market), seven differences
// in each, hints, a timer, and a miss counter, all offline.
// This program copies the static game and its screenshots to the
// output directory, then builds the dossier the judge reads with
// the vendored library from the kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const title = 'Atelier des Merveilles';
const scenes = ['Sunny Cottage', 'Harbour Dusk', 'Winter Market'];
const differencesPerScene = 7;
console.log(title, 'scenes:', scenes.join(', '),
  '-', differencesPerScene, 'differences each');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(title, 'dossier written:', dossier.length, 'bytes');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(title, 'dossier refused:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
