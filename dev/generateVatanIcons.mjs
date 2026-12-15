import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SVG_PATH = path.join(ROOT, 'public', 'vatan-icon.svg');
const PUBLIC_ICON_OUTPUTS = [
  ['public/apple-touch-icon.png', 180],
  ['public/apple-touch-icon-dev.png', 180],
  ['public/icon-192x192.png', 192],
  ['public/icon-dev-192x192.png', 192],
  ['public/icon-square-192x192.png', 192],
  ['public/icon-square-dev-192x192.png', 192],
  ['public/icon-512x512.png', 512],
  ['public/icon-dev-512x512.png', 512],
  ['public/icon-maskable-512x512.png', 512],
  ['public/icon-maskable-dev-512x512.png', 512],
  ['public/icon-square-512x512.png', 512],
  ['public/icon-square-dev-512x512.png', 512],
];
const TAURI_ICON_OUTPUTS = [
  ['32x32.png', 32],
  ['64x64.png', 64],
  ['128x128.png', 128],
  ['128x128@2x.png', 256],
  ['icon.png', 512],
];
const ICO_SIZES = [256, 128, 64, 48, 32, 16];
const ICNS_SIZES = [
  ['icp4', 16],
  ['icp5', 32],
  ['icp6', 64],
  ['ic07', 128],
  ['ic08', 256],
  ['ic09', 512],
  ['ic10', 1024],
];
const TRAY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
  <path d="M9 5H35C38.3 5 41 7.7 41 11V27C41 30.3 38.3 33 35 33H26L18 41V33H9C5.7 33 3 30.3 3 27V11C3 7.7 5.7 5 9 5Z" fill="none" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M13 13L21 27L23 27L31 13" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const RENDERED_PNGS = new Map();

function renderPng(size, svg) {
  if (!RENDERED_PNGS.has(size)) {
    RENDERED_PNGS.set(size, sharp(svg).resize(size, size, { fit: 'contain' }).png({ compressionLevel: 9 }).toBuffer());
  }

  return RENDERED_PNGS.get(size);
}

function makeIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const directory = Buffer.alloc(entries.length * 16);
  let offset = header.length + directory.length;

  entries.forEach(({ size, data }, index) => {
    const entry = directory.subarray(index * 16, (index + 1) * 16);
    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
  });

  return Buffer.concat([header, directory, ...entries.map(({ data }) => data)]);
}

function makeIcns(chunks) {
  const payload = Buffer.concat(chunks.map(({ id, data }) => {
    const header = Buffer.alloc(8);
    header.write(id, 0, 4, 'ascii');
    header.writeUInt32BE(data.length + header.length, 4);
    return Buffer.concat([header, data]);
  }));
  const header = Buffer.alloc(8);
  header.write('icns', 0, 4, 'ascii');
  header.writeUInt32BE(payload.length + header.length, 4);
  return Buffer.concat([header, payload]);
}

async function writeAsset(relativePath, data) {
  const target = path.join(ROOT, relativePath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, data);
}

async function generate() {
  const svg = await readFile(SVG_PATH);

  await Promise.all(PUBLIC_ICON_OUTPUTS.map(async ([file, size]) => {
    await writeAsset(file, await renderPng(size, svg));
  }));

  for (const directory of ['tauri/icons', 'tauri/icons/macos']) {
    await Promise.all(TAURI_ICON_OUTPUTS.map(async ([file, size]) => {
      await writeAsset(path.join(directory, file), await renderPng(size, svg));
    }));

    const icoEntries = await Promise.all(ICO_SIZES.map(async (size) => ({
      size,
      data: await renderPng(size, svg),
    })));
    await writeAsset(path.join(directory, 'icon.ico'), makeIco(icoEntries));

    const icnsChunks = await Promise.all(ICNS_SIZES.map(async ([id, size]) => ({
      id,
      data: await renderPng(size, svg),
    })));
    await writeAsset(path.join(directory, 'icon.icns'), makeIcns(icnsChunks));
  }

  const faviconEntries = await Promise.all(ICO_SIZES.map(async (size) => ({
    size,
    data: await renderPng(size, svg),
  })));
  await writeAsset('public/favicon.ico', makeIco(faviconEntries));

  const trayIcon = await sharp(Buffer.from(TRAY_SVG)).resize(44, 44).png().toBuffer();
  await writeAsset('tauri/icons/tray-macos.png', trayIcon);
}

generate().catch((error) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  process.stderr.write(`Vatan icon generation failed: ${message}\n`);
  process.exitCode = 1;
});
