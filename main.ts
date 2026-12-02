// main.ts — hands in the Alphabet Ashes entry: it copies game/ and
// screenshots/ from this repository into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Node 22, standard library only, no network, no installs.
//
// Step 1 — Resolve the paths. The repository root is the directory this
// file lives in (main.ts sits at the repo root); the output directory is
// MAKEFUN_OUTPUT_DIR outside the grader, /output inside it. Everything
// below uses absolute paths, and nothing here deletes the output
// directory itself.
import { cpSync, chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Step 2 — Copy game/ into the output directory, then make every copied
// file writable (mode 0644) and every directory traversable (mode 0755),
// so the grader can read the hand-in however it runs.
function copyTree(srcDir: string, destDir: string): number {
  mkdirSync(destDir, { recursive: true });
  let files = 0;
  for (const name of readdirSync(srcDir).sort()) {
    const src = join(srcDir, name);
    const dest = join(destDir, name);
    const stat = statSync(src);
    if (stat.isDirectory()) {
      files += copyTree(src, dest);
      chmodSync(dest, 0o755);
    } else if (stat.isFile()) {
      cpSync(src, dest);
      chmodSync(dest, 0o644);
      files += 1;
    }
    // Anything else (a symlink, a socket) is refused: the gate only
    // accepts plain files and directories.
  }
  return files;
}

// Step 3 — Copy screenshots/ the same way. The dossier builder reads them
// from the output directory, so they must land there beside game/.
function handIn(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameDir)) throw new Error('game/ is missing from the repository');
  if (!existsSync(shotsDir)) throw new Error('screenshots/ is missing from the repository');

  const gameFiles = copyTree(gameDir, join(OUTPUT_DIR, 'game'));
  const shotFiles = copyTree(shotsDir, join(OUTPUT_DIR, 'screenshots'));
  console.log(`copied ${gameFiles} game files and ${shotFiles} screenshots to ${OUTPUT_DIR}`);
}

handIn();

// Step 4 — Write dossier.json with the house library's buildDossier, using
// the gate's own caps from this bounty's gate.json: text at most 160 KiB,
// at most 4 screenshots of at most 256 KiB each, game/ at most 993
// entries and 48 MiB. buildDossier throws on anything it refuses, so a
// bad hand-in fails here with the cap named, before it is ever graded.
function writeDossier(): void {
  const dossier = buildDossier(OUTPUT_DIR, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  const dossierPath = join(OUTPUT_DIR, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);
  console.log(`wrote dossier.json (${dossier.length} bytes)`);
}

writeDossier();

// Step 5 — Verify the hand-in: the dossier must parse, name this dossier
// schema, and list the screenshots we copied; game/index.html must be
// present. This is a read-only check — it changes nothing in /output.
function verify(): void {
  const dossierPath = join(OUTPUT_DIR, 'dossier.json');
  const dossier = JSON.parse(readFileSync(dossierPath, 'utf8'));
  if (dossier.schema !== 'makefun/dossier/v1') {
    throw new Error(`unexpected dossier schema: ${dossier.schema}`);
  }
  if (!existsSync(join(OUTPUT_DIR, 'game', 'index.html'))) {
    throw new Error('game/index.html is missing from the hand-in');
  }
  const shots = readdirSync(join(OUTPUT_DIR, 'screenshots'))
    .filter((name) => /\.(png|jpe?g)$/i.test(name));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
  }
  console.log(`verified: dossier schema ok, ${shots.length} screenshots, game/index.html present`);
}

verify();
