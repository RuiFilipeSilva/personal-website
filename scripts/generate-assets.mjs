/**
 * Gera os assets estáticos de `public/`:
 *  - og-image.png (1200×630) a partir de scripts/og/og-image.html, com o Chrome/Edge headless
 *    (para usar as fontes reais do site);
 *  - apple-touch-icon.png (180×180) e favicon-32.png a partir de public/favicon.svg, com o sharp.
 *
 * Uso: npm run assets  (opcional: CHROME_PATH=/caminho/para/chrome)
 * Os PNG gerados são versionados; só é preciso correr isto quando o design mudar.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('Chrome/Edge não encontrado. Define CHROME_PATH.');

// 1. OG image
const profile = mkdtempSync(join(tmpdir(), 'og-'));
const shot = join(profile, 'og.png');
try {
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    `--user-data-dir=${profile}`,
    '--window-size=1200,630',
    '--virtual-time-budget=3000',
    `--screenshot=${shot}`,
    pathToFileURL(join(root, 'scripts/og/og-image.html')).href,
  ]);
  await sharp(shot)
    .resize(1200, 630)
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(join(pub, 'og-image.png'));
  console.log('✓ public/og-image.png');
} finally {
  rmSync(profile, { recursive: true, force: true });
}

// 2. Ícones a partir do favicon SVG
const svg = readFileSync(join(pub, 'favicon.svg'));
await sharp(svg, { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#0B0E11' })
  .png()
  .toFile(join(pub, 'apple-touch-icon.png'));
console.log('✓ public/apple-touch-icon.png');
await sharp(svg, { density: 300 }).resize(32, 32).png().toFile(join(pub, 'favicon-32.png'));
console.log('✓ public/favicon-32.png');
