// Renders the CHÂTEAU product bars as transparent WebP images.
// Usage: npm run images
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const W = 900;
const H = 1400;

const variants = {
  white: {
    choc: ['#FFF6E3', '#F1DDB6', '#D9BE8C'],
    wrap: ['#FBF3E4', '#E9D6B1'],
    ink: '#6B4A1F',
    foil: ['#F7E7B4', '#C9A45C', '#8A6A2E'],
    label: 'BLANC',
    note: 'Madagascar Vanilla',
  },
  dark: {
    choc: ['#6A4127', '#3D2215', '#1E0F08'],
    wrap: ['#1A0E08', '#050302'],
    ink: '#D8B26A',
    foil: ['#F2D98F', '#B8893A', '#6E4E1C'],
    label: 'NOIR',
    note: '72% Cacao',
  },
  silk: {
    choc: ['#A06B43', '#7A4A2B', '#4A2A17'],
    wrap: ['#1E3A8A', '#0B1638'],
    ink: '#E6ECF8',
    foil: ['#F4F6FA', '#B8C2D4', '#6B7890'],
    label: 'SOIE',
    note: 'Silk Milk Chocolate',
  },
  pista: {
    choc: ['#8A5A35', '#6A4127', '#3E2415'],
    wrap: ['#DDEFC9', '#8DB266'],
    ink: '#2E4A18',
    foil: ['#F6E7B0', '#C7A357', '#7D5F26'],
    label: 'PISTACHE',
    note: 'Roasted Pistachio',
    nuts: true,
  },
};

// Deterministic pseudo-random so images are reproducible.
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function bar(key, v) {
  const bx = 190;
  const by = 120;
  const bw = 520;
  const bh = 1160;
  const cols = 3;
  const rows = 7;
  const pad = 22;
  const gap = 14;
  const cw = (bw - pad * 2 - gap * (cols - 1)) / cols;
  const ch = (bh - pad * 2 - gap * (rows - 1)) / rows;
  const bev = 16;

  let squares = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = bx + pad + c * (cw + gap);
      const y = by + pad + r * (ch + gap);
      const x2 = x + cw;
      const y2 = y + ch;
      squares += `
        <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="6" fill="url(#face-${key})"/>
        <polygon points="${x},${y} ${x2},${y} ${x2 - bev},${y + bev} ${x + bev},${y + bev}" fill="#fff" opacity="0.28"/>
        <polygon points="${x},${y} ${x + bev},${y + bev} ${x + bev},${y2 - bev} ${x},${y2}" fill="#fff" opacity="0.14"/>
        <polygon points="${x2},${y} ${x2},${y2} ${x2 - bev},${y2 - bev} ${x2 - bev},${y + bev}" fill="#000" opacity="0.22"/>
        <polygon points="${x},${y2} ${x2},${y2} ${x2 - bev},${y2 - bev} ${x + bev},${y2 - bev}" fill="#000" opacity="0.32"/>
        <text x="${(x + x2) / 2}" y="${(y + y2) / 2 + 12}" text-anchor="middle" font-family="serif" font-weight="700" font-size="34" fill="#000" opacity="0.12">C</text>`;
    }
  }

  let nuts = '';
  if (v.nuts) {
    const rand = rng(42);
    for (let i = 0; i < 70; i++) {
      const x = bx + 30 + rand() * (bw - 60);
      const y = by + 30 + rand() * 560;
      const rx = 7 + rand() * 9;
      const ry = 4 + rand() * 6;
      const rot = rand() * 180;
      const col = ['#9CC46A', '#7FAE4C', '#B9D98A', '#6E9A3C'][Math.floor(rand() * 4)];
      nuts += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${col}"/>
        <ellipse cx="${x - 2}" cy="${y - 2}" rx="${rx * 0.5}" ry="${ry * 0.4}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="0.35"/>`;
    }
  }

  // Wrapper sleeve covers the lower part of the bar, with a torn foil edge.
  const wy = by + 640;
  const rand = rng(7);
  let tear = `M ${bx - 14} ${wy + 20}`;
  const steps = 18;
  for (let i = 1; i <= steps; i++) {
    const x = bx - 14 + ((bw + 28) / steps) * i;
    const y = wy + (i % 2 ? -10 - rand() * 22 : 6 + rand() * 12);
    tear += ` L ${x} ${y}`;
  }
  const foilPath = `${tear} L ${bx + bw + 14} ${by + bh + 14} L ${bx - 14} ${by + bh + 14} Z`;
  const sleeveTop = wy + 70;
  const cx = bx + bw / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="body-${key}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${v.choc[0]}"/>
      <stop offset="0.5" stop-color="${v.choc[1]}"/>
      <stop offset="1" stop-color="${v.choc[2]}"/>
    </linearGradient>
    <linearGradient id="face-${key}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${v.choc[0]}"/>
      <stop offset="1" stop-color="${v.choc[1]}"/>
    </linearGradient>
    <linearGradient id="foil-${key}" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0" stop-color="${v.foil[2]}"/>
      <stop offset="0.25" stop-color="${v.foil[0]}"/>
      <stop offset="0.5" stop-color="${v.foil[1]}"/>
      <stop offset="0.75" stop-color="${v.foil[0]}"/>
      <stop offset="1" stop-color="${v.foil[2]}"/>
    </linearGradient>
    <linearGradient id="wrap-${key}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${v.wrap[1]}"/>
      <stop offset="0.35" stop-color="${v.wrap[0]}"/>
      <stop offset="0.65" stop-color="${v.wrap[0]}"/>
      <stop offset="1" stop-color="${v.wrap[1]}"/>
    </linearGradient>
    <linearGradient id="gloss-${key}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.3" stop-color="#fff" stop-opacity="0.18"/>
      <stop offset="0.45" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g transform="rotate(-8 ${W / 2} ${H / 2})">
    <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="url(#body-${key})"/>
    ${squares}
    ${nuts}
    <path d="${foilPath}" fill="url(#foil-${key})"/>
    <rect x="${bx - 20}" y="${sleeveTop}" width="${bw + 40}" height="${by + bh - sleeveTop + 20}" rx="10" fill="url(#wrap-${key})"/>
    <rect x="${bx - 20}" y="${sleeveTop}" width="${bw + 40}" height="${by + bh - sleeveTop + 20}" rx="10" fill="url(#gloss-${key})"/>
    <rect x="${bx + 20}" y="${sleeveTop + 40}" width="${bw - 40}" height="${by + bh - sleeveTop - 60}" fill="none" stroke="${v.ink}" stroke-opacity="0.45" stroke-width="2"/>
    <text x="${cx}" y="${sleeveTop + 150}" text-anchor="middle" font-family="serif" font-size="30" letter-spacing="10" fill="${v.ink}" opacity="0.8">MAISON</text>
    <text x="${cx}" y="${sleeveTop + 240}" text-anchor="middle" font-family="serif" font-weight="700" font-size="62" letter-spacing="8" fill="${v.ink}">CHÂTEAU</text>
    <line x1="${cx - 60}" y1="${sleeveTop + 285}" x2="${cx + 60}" y2="${sleeveTop + 285}" stroke="${v.ink}" stroke-width="2"/>
    <text x="${cx}" y="${sleeveTop + 360}" text-anchor="middle" font-family="serif" font-style="italic" font-size="44" letter-spacing="6" fill="${v.ink}">${v.label}</text>
    <text x="${cx}" y="${sleeveTop + 420}" text-anchor="middle" font-family="sans-serif" font-size="20" letter-spacing="6" fill="${v.ink}" opacity="0.75">${v.note.toUpperCase()}</text>
  </g>
</svg>`;
}

mkdirSync('public/images', { recursive: true });
for (const [key, v] of Object.entries(variants)) {
  await sharp(Buffer.from(bar(key, v)))
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(`public/images/${key}.webp`);
  console.log(`public/images/${key}.webp`);
}
