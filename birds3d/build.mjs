// Bundles the aviary's birds for the game: see README.md.
import { build } from 'esbuild';
import { copyFile, mkdir, readFile, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '../public');
const web = join(resolve(process.env.AVIARY ?? join(here, '../../aviary')), 'web');
if (!existsSync(join(web, 'components/birdStage.ts'))) {
  console.error(`No aviary at ${web}. Set AVIARY to the path of its checkout.`);
  process.exit(1);
}

await build({
  entryPoints: [join(here, 'flock.js')],
  outfile: join(site, 'birds3d.js'),
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2022',
  // The aviary's own imports: one copy of three.js, and its "@/" paths.
  alias: { '@': web, three: join(here, 'node_modules/three') },
  logLevel: 'info',
});

// The model, and the painting of each species in the game.
const game = await readFile(join(site, 'game.js'), 'utf8');
const species = [...game.matchAll(/\bsci: '([^']+)'/g)].map(m => m[1]);
const paint = JSON.parse(await readFile(join(web, 'data/feeder-paint.json'), 'utf8'));
const wanted = ['songbird.glb'];
for (const sci of species) {
  const row = paint[sci];
  // The first form is the one the game shows.
  const file = typeof row === 'string' ? row : row && Object.values(row.forms)[0].paint;
  if (file) wanted.push(file);
  else console.log(`${sci} has no painting yet: it wears its flat colours.`);
}
const models = join(site, 'models');
await mkdir(models, { recursive: true });
for (const old of await readdir(models)) if (!wanted.includes(old)) await rm(join(models, old));
for (const file of wanted) await copyFile(join(web, 'public/models', file), join(models, file));
console.log(`${wanted.length} model files for ${species.length} species.`);
