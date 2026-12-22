// Project illustrations, 420 x 112. Colours follow the active theme.
const c = {
  bg: 'var(--bg)', line: 'var(--art-line)', dim: 'var(--art-dim)', soft: 'var(--soft)', text: 'var(--text)',
  blue: 'var(--blue)', purple: 'var(--purple)', cyan: 'var(--cyan)', green: 'var(--green)',
};
type Value = string | number;
const text = (x: Value, y: Value, value: string, { size = 13, fill = c.text, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${value}</text>`;
const rect = (x: Value, y: Value, w: Value, h: Value, fill: string, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const path = (d: string, stroke: string, width = 2, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

function artArrakit() {
  const box = (x: number, stroke: string) => rect(x, 24, 118, 64, c.bg, 6, `stroke="${stroke}" stroke-width="1.5"`)
    + rect(x + 14, 40, 52, 5, stroke, 2.5) + rect(x + 14, 53, 84, 5, c.line, 2.5) + rect(x + 14, 66, 68, 5, c.line, 2.5);
  return box(48, c.cyan) + box(254, c.blue)
    + path('M210 14V98', c.dim, 2, 'stroke-dasharray="1 7"')
    + path('M170 56H198', c.purple) + path('M204 50l12 12m0-12l-12 12', c.purple, 2.5)
    + path('M344 76l6 6 11-13', c.green, 3);
}

function artSwitchyard() {
  // One task enters; the router sends it to one of several models.
  const nodes: [number, number, string][] = [[348, 30, c.dim], [348, 56, c.green], [348, 82, c.dim]];
  return rect(40, 44, 26, 24, c.bg, 5, `stroke="${c.soft}" stroke-width="1.5"`)
    + path('M66 56H150', c.soft, 2)
    + `<path d="M150 36h44a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-44a8 8 0 0 1-8-8V44a8 8 0 0 1 8-8z" fill="${c.bg}" stroke="${c.green}" stroke-width="1.5"/>`
    + path('M158 52h28M158 60h20', c.green, 2)
    + nodes.map(([x, y], i) => path(`M202 56C250 56 250 ${y} ${x - 14} ${y}`, i === 1 ? c.green : c.line, i === 1 ? 2.5 : 1.5)).join('')
    + nodes.map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="7" fill="${col}"/>`).join('');
}

function artGlass() {
  const cx = 210, cy = 56, r = 42;
  let out = '';
  for (let x = 40; x <= 380; x += 17) {
    const d = Math.abs(x - cx);
    if (d >= r) { out += path(`M${x} 0V112`, c.line, 2); continue; }
    const half = Math.sqrt(r * r - d * d);
    const inner = cx + (x - cx) * 0.52;
    out += path(`M${x} 0V${(cy - half).toFixed(1)}M${x} ${(cy + half).toFixed(1)}V112`, c.line, 2)
      + path(`M${x} ${(cy - half).toFixed(1)}Q${inner} ${cy} ${x} ${(cy + half).toFixed(1)}`, c.cyan, 2.5);
  }
  return out + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.blue}" fill-opacity=".12" stroke="${c.blue}" stroke-width="2"/>`
    + path('M181 38A34 34 0 0 1 200 24', c.text, 3);
}

function artWearable() {
  // A pulse, decoded into bytes.
  let bytes = '';
  for (let i = 0; i < 24; i += 1) {
    bytes += rect(250 + (i % 8) * 16, 30 + Math.floor(i / 8) * 19, 12, 14, [c.cyan, c.line, c.blue, c.line, c.line, c.green, c.line][(i * 5) % 7], 2);
  }
  return path('M40 56H92l10-14 12 14h14l12-36 16 66 12-30h52', c.cyan, 2.5) + bytes;
}

function artBoard() {
  // A two-layer carrier board: two module footprints, traces and pads.
  const mod = (x: number, stroke: string) => rect(x, 30, 72, 52, c.bg, 4, `stroke="${stroke}" stroke-width="1.5"`)
    + [0, 1, 2, 3, 4, 5].map((k) => rect(x + 6 + k * 11, 24, 5, 8, stroke, 1.5)).join('')
    + text(x + 36, 60, '◎', { size: 16, fill: stroke, anchor: 'middle' });
  let traces = '';
  for (let k = 0; k < 4; k += 1) traces += path(`M120 ${40 + k * 10}H196`, c.green, 1.5, 'stroke-opacity=".55"');
  const pads = [[300, 40], [328, 40], [356, 40], [300, 72], [328, 72], [356, 72]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c.bg}" stroke="${c.cyan}" stroke-width="1.5"/>`).join('');
  return rect(28, 16, 364, 80, 'none', 6, `stroke="${c.line}" stroke-width="1.5"`)
    + mod(40, c.cyan) + mod(200, c.green) + traces + pads;
}

function artPerformance() {
  const row = (y: number, parts: [number, string][]) => { let x = 48; return parts.map(([w, f]) => { const s = rect(x, y, w, 16, f, 3); x += w + 3; return s; }).join(''); };
  return row(28, [[46, c.blue], [196, c.purple], [72, c.cyan]]) + row(68, [[30, c.blue], [12, c.purple], [16, c.cyan]])
    + path('M112 62V98', c.green, 2) + path('M368 22V98', c.dim, 2, 'stroke-dasharray="1 7"')
    + path('M358 80H128', c.green, 1.5) + path('M136 73l-9 7 9 7', c.green);
}

function artPstack() {
  // Four workflow stages; the last is verified.
  const palette = [c.dim, c.blue, c.purple, c.green];
  return palette.map((col, i) => rect(70, 22 + i * 19, 220, 14, col, 3, `fill-opacity="${i === 3 ? 1 : 0.5}"`)).join('')
    + path('M300 85l7 7 13-16', c.green, 3)
    + path('M48 29h8M48 48h8M48 67h8M48 86h8', c.dim, 2);
}

function artAirl() {
  return rect(70, 32, 76, 48, c.bg, 6, `stroke="${c.blue}" stroke-width="1.5"`)
    + path('M96 48l-9 8 9 8M120 48l9 8-9 8', c.blue)
    + path('M166 44C196 26 226 26 252 42', c.purple) + path('M243 33l10 9-13 3', c.purple)
    + path('M252 70C226 88 196 88 166 70', c.green) + path('M175 79l-10-9 13-3', c.green)
    + [[286, 40], [286, 72], [318, 28], [318, 56], [318, 84], [350, 56]].map(([x, y], i, a) =>
      (i < 2 ? a.slice(2, 5).map(([p, q]) => path(`M${x} ${y}L${p} ${q}`, c.line, 1.5)).join('')
        : i < 5 ? path(`M${x} ${y}L350 56`, c.line, 1.5) : '')).join('')
    + [[286, 40], [286, 72], [318, 28], [318, 56], [318, 84], [350, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${c.purple}"/>`).join('');
}

function artDefault(accent: string) {
  // Fallback glyph for a pinned repo without curated art.
  return `<path d="M168 40l-22 16 22 16M252 40l22 16-22 16" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
    + path('M196 80l28-48', accent, 3)
    + [40, 56, 72].map((y) => rect(300, y - 4, 80, 8, c.line, 3)).join('');
}

const art: Record<string, () => string> = {
  arrakit: artArrakit, switchyard: artSwitchyard, 'liquid-glass-react': artGlass, 'wearable5.0': artWearable,
  'ESP32-BlueJammer': artBoard, 'performance-engineering': artPerformance, 'pstack-for-codex': artPstack, AIRL: artAirl,
};
export const illustration = (repo: string) => (art[repo] ?? (() => artDefault(c.blue)))();
