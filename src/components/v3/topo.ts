/*
 * Topographic contour lines as real vectors. A smooth height field (a few
 * soft hills and valleys) is traced with marching squares, the segments are
 * chained into lines, and each line is smoothed with quadratic curves.
 * Runs once on the server; the result is a single SVG path string.
 */

type P = [number, number];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function contourPath({
  w,
  h,
  seed = 1,
  hills = 14,
  levels = 16,
  cell = 18,
}: {
  w: number;
  h: number;
  seed?: number;
  hills?: number;
  levels?: number;
  cell?: number;
}) {
  const rand = rng(seed);
  const span = Math.max(w, h);
  const bumps = Array.from({ length: hills }, () => ({
    x: (rand() * 1.3 - 0.15) * w,
    y: (rand() * 1.3 - 0.15) * h,
    a: (rand() < 0.5 ? -1 : 1) * (0.5 + rand() * 0.7),
    s: span * (0.1 + rand() * 0.18),
  }));
  const tilt = rand() * Math.PI * 2;
  const field = (x: number, y: number) => {
    let v = 0.35 * Math.sin((x * Math.cos(tilt) + y * Math.sin(tilt)) / (span * 0.22));
    for (const b of bumps) {
      const dx = x - b.x;
      const dy = y - b.y;
      v += b.a * Math.exp(-(dx * dx + dy * dy) / (b.s * b.s));
    }
    return v;
  };

  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const gx = (i: number) => (i / cols) * w;
  const gy = (j: number) => (j / rows) * h;
  const grid: number[][] = [];
  let lo = Infinity;
  let hi = -Infinity;
  for (let j = 0; j <= rows; j++) {
    grid[j] = [];
    for (let i = 0; i <= cols; i++) {
      const v = field(gx(i), gy(j));
      grid[j][i] = v;
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
  }

  const out: string[] = [];
  const key = (p: P) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;

  for (let l = 1; l <= levels; l++) {
    const iso = lo + ((hi - lo) * l) / (levels + 1);
    const segs: [P, P][] = [];

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = grid[j][i]; // top left
        const b = grid[j][i + 1]; // top right
        const c = grid[j + 1][i + 1]; // bottom right
        const d = grid[j + 1][i]; // bottom left
        const lerp = (p: P, q: P, vp: number, vq: number): P => {
          const t = (iso - vp) / (vq - vp);
          return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
        };
        const tl: P = [gx(i), gy(j)];
        const tr: P = [gx(i + 1), gy(j)];
        const br: P = [gx(i + 1), gy(j + 1)];
        const bl: P = [gx(i), gy(j + 1)];
        const pts: P[] = [];
        if (a < iso !== b < iso) pts.push(lerp(tl, tr, a, b));
        if (b < iso !== c < iso) pts.push(lerp(tr, br, b, c));
        if (c < iso !== d < iso) pts.push(lerp(br, bl, c, d));
        if (d < iso !== a < iso) pts.push(lerp(bl, tl, d, a));
        if (pts.length === 2) segs.push([pts[0], pts[1]]);
        else if (pts.length === 4) {
          segs.push([pts[0], pts[1]]);
          segs.push([pts[2], pts[3]]);
        }
      }
    }

    // chain segments that share endpoints into polylines
    const ends = new Map<string, number[]>();
    segs.forEach((s, n) => {
      for (const p of s) {
        const k = key(p);
        const list = ends.get(k);
        if (list) list.push(n);
        else ends.set(k, [n]);
      }
    });
    const used = new Uint8Array(segs.length);
    const next = (p: P) => (ends.get(key(p)) ?? []).find((n) => !used[n]);

    for (let n = 0; n < segs.length; n++) {
      if (used[n]) continue;
      used[n] = 1;
      const line: P[] = [segs[n][0], segs[n][1]];
      for (const dir of [1, 0] as const) {
        for (;;) {
          const tip = dir ? line[line.length - 1] : line[0];
          const m = next(tip);
          if (m === undefined) break;
          used[m] = 1;
          const [p, q] = segs[m];
          const far = key(p) === key(tip) ? q : p;
          if (dir) line.push(far);
          else line.unshift(far);
        }
      }
      if (line.length < 4) continue;
      out.push(smooth(line));
    }
  }
  return out.join("");
}

// quadratic curves through the midpoints: smooth, and cheap to describe
function smooth(pts: P[]) {
  const f = (n: number) => Math.round(n * 10) / 10;
  const mid = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const m = mid(pts[i], pts[i + 1]);
    d += `Q${f(pts[i][0])},${f(pts[i][1])} ${f(m[0])},${f(m[1])}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${f(last[0])},${f(last[1])}`;
}
