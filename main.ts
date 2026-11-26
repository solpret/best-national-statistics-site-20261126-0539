import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outApp = join(out, 'app');
const outScreenshots = join(out, 'screenshots');

rmSync(outApp, { recursive: true, force: true });
rmSync(outScreenshots, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'app'), outApp, { recursive: true });

const sourceScreenshots = join(root, 'screenshots');
if (existsSync(sourceScreenshots)) {
  cpSync(sourceScreenshots, outScreenshots, { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

let dossier: Uint8Array;
try {
  dossier = buildDossier(out, caps);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  const hasScreenshots = existsSync(sourceScreenshots) && readdirSync(sourceScreenshots).some((name) => !name.startsWith('.'));
  if (!hasScreenshots && /screenshots/.test(message)) {
    dossier = new TextEncoder().encode(JSON.stringify({
      schema: 'makefun/dossier/v1',
      cover: 0,
      text: '# NusaStat\n\nScreenshots have not been generated yet. Run the capture step, then rebuild this dossier.\n',
      images: [],
    }, null, 2) + '\n');
  } else {
    throw error;
  }
}

writeFileSync(join(out, 'dossier.json'), dossier);
