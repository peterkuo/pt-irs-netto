// Minimalist geometric Euro + 14-month ledger emblem for PT 14-Month Net & IRS.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundRect(x, y, x0, y0, x1, y1, r) {
  const cx = Math.max(x0 + r, Math.min(x1 - r, x));
  const cy = Math.max(y0 + r, Math.min(y1 - r, y));
  return Math.hypot(x - cx, y - cy) <= r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const cx = n * 0.54;
  const cy = n * 0.5;
  const rOuter = n * 0.30;
  const rInner = n * 0.19;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const d = Math.hypot(px - cx, py - cy);
      const onArc = d >= rInner && d <= rOuter && px <= cx + n * 0.17;
      const bar1 = inRoundRect(px, py, n * 0.22, n * 0.41, n * 0.56, n * 0.47, n * 0.025);
      const bar2 = inRoundRect(px, py, n * 0.22, n * 0.53, n * 0.52, n * 0.59, n * 0.025);
      const accentDot = Math.hypot(px - n * 0.72, py - n * 0.28) <= n * 0.055;
      const color = accentDot ? 0xd9a938 : (onArc || bar1 || bar2) ? 0xf5f3ec : 0x1e5641;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
