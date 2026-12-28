import { mkdir, writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(size, rgba) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function setPixel(rgba, size, x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= size || y >= size) return;
  const i = (y * size + x) * 4;
  rgba[i] = r;
  rgba[i + 1] = g;
  rgba[i + 2] = b;
  rgba[i + 3] = a;
}

function drawIcon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const bg = [12, 16, 14];
  const gold = [196, 164, 106];
  const emerald = [60, 184, 138];
  const radius = Math.max(3, Math.round(size * 0.22));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x < radius ? radius - x : x >= size - radius ? x - (size - radius - 1) : 0;
      const dy = y < radius ? radius - y : y >= size - radius ? y - (size - radius - 1) : 0;
      if (dx * dx + dy * dy > radius * radius) {
        setPixel(rgba, size, x, y, 0, 0, 0, 0);
      } else {
        setPixel(rgba, size, x, y, bg[0], bg[1], bg[2], 255);
      }
    }
  }

  const cx = (size - 1) / 2;
  const cy = size * 0.5;
  const outer = size * 0.34;
  const inner = size * 0.22;
  const stroke = Math.max(1, Math.round(size * 0.045));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - cx) / outer;
      const ny = (y - cy) / (outer * 1.15);
      const d = Math.sqrt(nx * nx + ny * ny);
      const shield =
        y > size * 0.18 &&
        y < size * 0.86 &&
        Math.abs(x - cx) < outer * (1 - Math.max(0, (y - size * 0.55) / (size * 0.4)));
      if (!shield) continue;
      if (Math.abs(d - 1) * outer < stroke) {
        setPixel(rgba, size, x, y, gold[0], gold[1], gold[2]);
      }
      const ix = (x - cx) / inner;
      const iy = (y - cy) / (inner * 1.15);
      const id = Math.sqrt(ix * ix + iy * iy);
      if (Math.abs(id - 1) * inner < Math.max(1, stroke - 1) && y < size * 0.78) {
        setPixel(rgba, size, x, y, emerald[0], emerald[1], emerald[2]);
      }
      const cr = size * 0.055;
      if ((x - cx) ** 2 + (y - cy) ** 2 <= cr * cr) {
        setPixel(rgba, size, x, y, gold[0], gold[1], gold[2]);
      }
    }
  }
  return encodePng(size, rgba);
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#0c100e"/>
  <path d="M64 16 106 34v31c0 24-16 42-42 47-26-5-42-23-42-47V34L64 16Z" fill="none" stroke="#c4a46a" stroke-width="5"/>
  <path d="M64 32 92 44v20c0 16-11 28-28 32-17-4-28-16-28-32V44L64 32Z" fill="none" stroke="#3cb88a" stroke-width="4"/>
  <circle cx="64" cy="62" r="7" fill="#c4a46a"/>
</svg>`;

await mkdir("extension/icons", { recursive: true });
await writeFile("extension/icons/icon.svg", svg);
for (const size of [16, 48, 128]) {
  await writeFile(`extension/icons/icon${size}.png`, drawIcon(size));
}
console.log("wrote extension icons");
