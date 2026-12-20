// Procedural "unmeasured terrain" art: posterised value noise drawn as pixel
// cells, with contour edges, stepped black print blocks and a mono label.

export type ArtVariant =
  | { kind: "hero" }
  | { kind: "sector"; seed: number; tone: "light" | "heavy"; label?: string };

type ColorFor = (band: number, edge: boolean, r: number, x: number, y: number, v: number) => string;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed: number) {
  const hash = (x: number, y: number) => {
    let h = (x * 374761393 + y * 668265263 + seed * 982451653) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const value = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = smooth(x - xi);
    const yf = smooth(y - yi);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x: number, y: number) => {
    let sum = 0;
    let amp = 0.55;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < 4; o++) {
      sum += value(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.03;
    }
    return sum / norm;
  };
}

function setup(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  return { ctx, w, h };
}

function terrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: { seed: number; cell: number; scale: number; bands: number; colorFor: ColorFor },
) {
  const { seed, cell, scale, bands, colorFor } = opts;
  const noise = makeNoise(seed);
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const grid: number[][] = [];
  for (let y = 0; y <= rows; y++) {
    const row: number[] = [];
    for (let x = 0; x <= cols; x++) row.push(noise(x * cell * scale, y * cell * scale));
    grid.push(row);
  }
  const band = (v: number) => Math.min(bands - 1, Math.floor(v * bands));
  const rand = mulberry32(seed);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = grid[y][x];
      const b = band(v);
      const edge = b !== band(grid[y][x + 1]) || b !== band(grid[y + 1][x]);
      ctx.fillStyle = colorFor(b, edge, rand(), x, y, v);
      ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }
  return { grid, cols, rows };
}

function blocks(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const rand = mulberry32(seed * 7 + 3);
  ctx.fillStyle = "#1d1d1d";
  const step = Math.max(6, Math.round(w / 70));
  let x = w - step * (4 + Math.floor(rand() * 6));
  for (let y = 0; y < h * 0.55; y += step) {
    if (rand() > 0.6) x += step * (rand() > 0.5 ? 1 : -1);
    ctx.fillRect(x, y, w - x, step);
  }
  for (let i = 0; i < 4; i++) {
    const bw = step * (3 + Math.floor(rand() * 10));
    const bh = step * (rand() > 0.5 ? 1 : 2);
    ctx.fillRect(Math.floor(rand() * (w - bw)), Math.floor(rand() * (h - bh)), bw, bh);
  }
  ctx.fillRect(step * 2, h - step * 4, w * 0.45, step * 1.4);
}

function monoFamily() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--font-plex-mono").trim();
  return v || "monospace";
}

function label(ctx: CanvasRenderingContext2D, w: number, text: string, x: number, y: number, bg: string, fg: string) {
  ctx.font = `500 11px ${monoFamily()}`;
  const tw = ctx.measureText(text).width;
  const lx = Math.max(8, Math.min(x, w - tw - 24));
  ctx.fillStyle = bg;
  ctx.fillRect(lx, y, tw + 16, 22);
  ctx.fillStyle = fg;
  ctx.textBaseline = "middle";
  ctx.fillText(text, lx + 8, y + 11);
}

const greys = ["#e6e6e6", "#d2d2d2", "#bfbfbf", "#dcdcdc", "#c8c8c8", "#ececec", "#b4b4b4"];

function drawSector(canvas: HTMLCanvasElement, seed: number, tone: "light" | "heavy", text?: string) {
  const s = setup(canvas);
  if (!s) return;
  const { ctx, w, h } = s;
  const accent = ["#e8695f", "#f09a92", "#d9574d"];
  terrain(ctx, w, h, {
    seed,
    cell: Math.max(4, Math.round(w / 140)),
    scale: 0.0075,
    bands: 9,
    colorFor(b, edge, r) {
      const isAccent = tone === "heavy" ? b % 3 !== 0 : b === 6 || b === 2;
      if (edge) return isAccent ? "#a8413a" : "#8c8c8c";
      if (r < 0.06) return isAccent ? "#f5c1bb" : "#f7f7f7";
      return isAccent ? accent[b % accent.length] : greys[b % greys.length];
    },
  });
  blocks(ctx, w, h, seed);
  if (text) {
    label(ctx, w, text, Math.round(w * 0.56), Math.round(h * 0.78), "#e8695f", "#ffffff");
  }
}

function drawHero(canvas: HTMLCanvasElement) {
  const s = setup(canvas);
  if (!s) return;
  const { ctx, w, h } = s;
  const region = makeNoise(99);
  const cell = Math.max(3, Math.round(w / 220));
  const blues = ["#2a5bc4", "#3466cf", "#2350b6", "#3a6ad6", "#2c5ec9"];
  const { grid, cols, rows } = terrain(ctx, w, h, {
    seed: 5,
    cell,
    scale: 0.0042,
    bands: 12,
    colorFor(b, edge, r, x, y, v) {
      if (v < 0.46) return r < 0.02 ? "#0b1634" : "#060d24";
      const unmeasured = region(x * cell * 0.006 + 40, y * cell * 0.006) > 0.66 && v > 0.52;
      if (unmeasured) return edge ? "#7a221d" : r < 0.05 ? "#c2453c" : "#a8322d";
      if (edge) return "#021b59";
      return blues[b % blues.length];
    },
  });
  const rand = mulberry32(31);
  ctx.fillStyle = "#f2f2f2";
  let placed = 0;
  let tries = 0;
  while (placed < 18 && tries < 800) {
    tries++;
    const gx = Math.floor(rand() * cols);
    const gy = Math.floor(rand() * rows);
    if (grid[gy][gx] > 0.52) {
      ctx.fillRect(gx * cell, gy * cell, cell * 1.6, cell * 1.6);
      placed++;
    }
  }
}

export function drawArt(canvas: HTMLCanvasElement, variant: ArtVariant) {
  if (variant.kind === "hero") drawHero(canvas);
  else drawSector(canvas, variant.seed, variant.tone, variant.label);
}
