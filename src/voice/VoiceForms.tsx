import { useId } from "react";
/* ---------------------------------------------------------------------------------------------
   VOICE forms. Each design variation has its own object that carries the whole act,
   not just listening: listen → think → done, so the same object visibly turns a thought into
   an action. All are driven by one speech envelope (three phrases, then a pause).
   Pure SVG, colour from currentColor, no glows, no spinners.
---------------------------------------------------------------------------------------------- */
export type Phase = "listen" | "think" | "done" | "rest";

/** Speech envelope 0..1 at t in 0..1: three phrases, then the pause while VOICE waits. */
export function envelope(t: number) {
  const bands: [number, number, number][] = [[0.03, 0.25, 1], [0.29, 0.54, 0.8], [0.59, 0.72, 0.55]];
  const b = bands.find(([a, z]) => t > a && t < z);
  return b ? b[2] * Math.sin((Math.PI * (t - b[0])) / (b[1] - b[0])) : 0;
}
const clamp = (v: number) => Math.min(0.999, Math.max(0, v));

/** A 7-row check mark used by quantised forms when the action is done. */
const CHECK = (c: number, k: number, cols: number, rows: number) => {
  const x = (c / (cols - 1)) * 2 - 1; // -1..1
  const y = k / (rows - 1); // 0 bottom .. 1 top
  const left = x > -0.42 && x < -0.05 && Math.abs(y - (0.55 - (x + 0.42) * 1.05)) < 0.13;
  const right = x >= -0.08 && x < 0.5 && Math.abs(y - (0.16 + (x + 0.08) * 1.45)) < 0.13;
  return left || right;
};

/** Console · Dot Field. listen: columns rise with speech. think: a scan band sweeps. done: the dots form a tick. */
export function DotField({ cols = 48, rows = 9, width = 960, height = 180, quiet, phase }: { cols?: number; rows?: number; width?: number; height?: number; quiet?: boolean; phase?: Phase }) {
  const ph: Phase = phase ?? (quiet ? "rest" : "listen");
  const cw = width / cols;
  const rh = height / rows;
  const r = Math.min(cw, rh) * 0.3;
  const dots = [];
  for (let c = 0; c < cols; c++) {
    const t = (c + 0.5) / cols;
    const lit = Math.round((0.12 + 0.88 * envelope(t) * (0.75 + 0.25 * Math.sin(c * 1.7))) * rows);
    for (let k = 0; k < rows; k++) {
      const on =
        ph === "listen" ? k < lit
        : ph === "think" ? Math.abs(((c - k * 0.8) % (cols * 0.45)) - cols * 0.3) < 2.2 || k === 0
        : ph === "done" ? CHECK(c, k, cols, rows)
        : k === 0;
      dots.push(<circle key={`${c}-${k}`} cx={c * cw + cw / 2} cy={height - (k * rh + rh / 2)} r={r} className={on ? "f-on" : "f-off"} />);
    }
  }
  return (
    <svg className={`vf vf-dots is-${ph}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
      {dots}
    </svg>
  );
}

/** Ember · Contour Halo. listen: contours ripple. think: they twist into a slow vortex. done: they press into a wax seal. */
export function ContourHalo({ size = 260, rings = 14, calm, phase }: { size?: number; rings?: number; calm?: boolean; phase?: Phase }) {
  const ph: Phase = phase ?? (calm ? "rest" : "listen");
  const c = size / 2;
  const n = ph === "done" ? Math.max(5, Math.round(rings * 0.45)) : rings;
  const paths = Array.from({ length: n }, (_, i) => {
    const base = ph === "done" ? c * (0.34 + (0.36 * i) / n) : c * (0.22 + (0.74 * i) / n);
    const amp = ph === "rest" || ph === "done" ? 0.4 : ph === "think" ? 1.5 + i * 0.5 : 2 + i * 0.9;
    let d = "";
    for (let a = 0; a <= 360; a += 6) {
      const th = (a * Math.PI) / 180;
      const twist = ph === "think" ? i * 0.42 : 0;
      const rr = base + amp * (Math.sin(th * 3 + i * 0.5 + twist) * 0.6 + Math.sin(th * 5 - i * 0.3) * 0.4);
      d += `${a ? "L" : "M"}${(c + rr * Math.cos(th + twist * 0.3)).toFixed(1)} ${(c + rr * Math.sin(th + twist * 0.3)).toFixed(1)}`;
    }
    return <path key={i} d={d + "Z"} style={{ opacity: 0.95 - (0.75 * i) / n }} />;
  });
  return (
    <svg className={`vf vf-halo is-${ph}`} viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
      {paths}
      {ph === "done" ? (
        <>
          <circle cx={c} cy={c} r={c * 0.3} className="f-core" />
          <path d={`M${c - c * 0.13} ${c + 1} l${c * 0.09} ${c * 0.09} l${c * 0.18} ${-c * 0.2}`} className="f-tick" />
        </>
      ) : (
        <circle cx={c} cy={c} r={c * 0.1} className="f-core" />
      )}
    </svg>
  );
}

/* Tide listening: each spoken phrase is a soft petal per tint. Blue is the widest and sits behind,
   amber is offset to the right, rose is the smallest and leans left, so overlaps read as layered light. */
const TIDE_BANDS: [number, number, number][] = [[0.03, 0.25, 1], [0.29, 0.54, 0.8], [0.59, 0.72, 0.55]];
const TIDE_LAYERS = [
  { k: 1, shift: 0, w: 1.12, skew: 0.92 },
  { k: 0.78, shift: 0.1, w: 0.96, skew: 1.1 },
  { k: 0.56, shift: -0.08, w: 0.8, skew: 1 },
];
function tidePetal(t: number, i: number) {
  const L = TIDE_LAYERS[i] ?? TIDE_LAYERS[0];
  let v = 0;
  for (const [a, z, amp] of TIDE_BANDS) {
    const span = z - a;
    const c = (a + z) / 2 + L.shift * span;
    const half = (span / 2) * L.w;
    const u = (t - (c - half)) / (2 * half);
    if (u > 0 && u < 1) v = Math.max(v, amp * L.k * Math.pow(Math.sin(Math.PI * Math.pow(u, L.skew)), 1.6));
  }
  return v;
}

/** Daylight · Tide. listen: three tints swell. think: they braid across each other. done: they settle into one calm band.
    Each tint is densest on the waterline and thins toward its edge, with a hairline rim, so overlaps read as clean colour. */
export function Tide({ width = 900, height = 200, calm, phase, colors = ["#3f97d6", "#f0a24a", "#e2668c"] }: { width?: number; height?: number; calm?: boolean; phase?: Phase; colors?: string[] }) {
  const ph: Phase = phase ?? (calm ? "rest" : "listen");
  const uid = useId().replace(/:/g, "");
  const mid = height / 2;
  const step = Math.max(2, Math.round(width / 190));
  const layer = (i: number) => {
    const k = 1 - i * 0.22;
    let top = `M0 ${mid}`;
    let bot = "";
    for (let x = 0; x <= width; x += step) {
      const t = x / width;
      let up: number;
      let off = 0;
      if (ph === "listen") up = tidePetal(t, i) * height * 0.44;
      else if (ph === "think") {
        up = height * 0.1 * Math.sin(Math.PI * t);
        off = height * 0.22 * Math.sin(t * 9 + (i * 2 * Math.PI) / 3) * Math.sin(Math.PI * t);
      } else if (ph === "done") up = height * (0.07 - i * 0.02) * Math.sin(Math.PI * t);
      else up = height * 0.04 * Math.sin(Math.PI * t);
      top += ` L${x} ${(mid + off - up).toFixed(1)}`;
      bot = ` L${x} ${(mid + off + up).toFixed(1)}` + bot;
    }
    return top + bot + "Z";
  };
  const cols = ph === "done" ? [colors[0]] : colors;
  const core = ph === "done" ? 0.62 : 0.5;
  return (
    <svg className={`vf vf-tide is-${ph}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
      <defs>
        {cols.map((col, i) => (
          <linearGradient key={i} id={`${uid}t${i}`} x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={col} stopOpacity={0.2} />
            <stop offset="0.5" stopColor={col} stopOpacity={core} />
            <stop offset="1" stopColor={col} stopOpacity={0.2} />
          </linearGradient>
        ))}
        <linearGradient id={`${uid}ax`} x1="0" y1="0" x2={width} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="currentColor" stopOpacity={0} />
          <stop offset="0.12" stopColor="currentColor" stopOpacity={0.22} />
          <stop offset="0.88" stopColor="currentColor" stopOpacity={0.22} />
          <stop offset="1" stopColor="currentColor" stopOpacity={0} />
        </linearGradient>
      </defs>
      <g className="f-tints">
        {cols.map((col, i) => (
          <path key={i} d={layer(i)} fill={`url(#${uid}t${i})`} stroke={col} strokeOpacity={0.7} strokeWidth={width > 300 ? 1 : 0.6} strokeLinejoin="round" />
        ))}
      </g>
      <path d={`M0 ${mid} H${width}`} className="f-axis" style={{ stroke: `url(#${uid}ax)`, opacity: 1 }} />
    </svg>
  );
}

/** Round 1 · Terrain. listen: a landscape rises where Brent speaks. think: the ranges gather into one summit. done: one horizon with the summit marked. */
export function Terrain({ width = 1248, height = 150, lines = 18, phase = "listen" }: { width?: number; height?: number; lines?: number; phase?: Phase }) {
  const count = phase === "done" ? 3 : lines;
  const paths = Array.from({ length: count }, (_, i) => {
    const depth = i / count;
    const y0 = height - 8 - depth * (height * 0.45);
    let d = "";
    for (let x = 0; x <= width; x += 10) {
      const t = x / width;
      let e: number;
      if (phase === "listen") e = envelope(clamp(t + (depth - 0.5) * 0.04)) * (0.8 + 0.2 * Math.sin(t * 40 + i));
      else if (phase === "think") e = Math.exp(-Math.pow((t - 0.5 - (depth - 0.5) * 0.1) / (0.07 + 0.12 * (1 - depth)), 2)) * 0.9;
      else if (phase === "done") e = Math.exp(-Math.pow((t - 0.5) / 0.05, 2)) * (i === 0 ? 0.9 : 0);
      else e = 0;
      const y = y0 - e * height * 0.5 * (1 - depth * 0.6);
      d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
    }
    return <path key={i} d={d} style={{ opacity: 0.85 - depth * 0.7 }} />;
  });
  return (
    <svg className={`vf vf-terrain is-${phase}`} viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" aria-hidden="true">
      {paths}
    </svg>
  );
}

/** Round 2 · Dial. listen: the arc grows, a tick per phrase. think: twelve segments fill in order. done: a closed ring with a tick. */
export function Dial({ size = 120, progress = 0.62, phase = "listen" }: { size?: number; progress?: number; phase?: Phase }) {
  const c = size / 2;
  const r = c - 8;
  const len = 2 * Math.PI * r;
  const p = phase === "done" ? 1 : progress;
  return (
    <svg className={`vf vf-dial is-${phase}`} viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
      <circle cx={c} cy={c} r={r} className="f-track" />
      {phase === "think" ? (
        Array.from({ length: 12 }, (_, i) => {
          const a0 = (i / 12) * 2 * Math.PI - Math.PI / 2 + 0.06;
          const a1 = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2 - 0.06;
          return <path key={i} d={`M${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)}`} className="f-arc" style={{ opacity: i < 7 ? 1 : 0.15 }} />;
        })
      ) : (
        <circle cx={c} cy={c} r={r} className="f-arc" strokeDasharray={`${len * p} ${len}`} transform={`rotate(-90 ${c} ${c})`} />
      )}
      {phase === "listen"
        ? [0.25, 0.54].map((q) => {
            const a = q * 2 * Math.PI - Math.PI / 2;
            return <line key={q} x1={c + (r - 10) * Math.cos(a)} y1={c + (r - 10) * Math.sin(a)} x2={c + (r + 4) * Math.cos(a)} y2={c + (r + 4) * Math.sin(a)} className="f-tick" />;
          })
        : null}
      <circle cx={c} cy={c} r={c * 0.3} className="f-core" />
      {phase === "done" ? <path d={`M${c - c * 0.13} ${c + 1} l${c * 0.09} ${c * 0.09} l${c * 0.18} ${-c * 0.2}`} className="f-check" /> : null}
    </svg>
  );
}

/** Round 3 · Dot Horizon. listen: the field lifts where Brent speaks. think: dots gather into a road to the horizon. done: one bright point has arrived. */
export function DotHorizon({ width = 900, height = 220, quiet, phase }: { width?: number; height?: number; quiet?: boolean; phase?: Phase }) {
  const ph: Phase = phase ?? (quiet ? "rest" : "listen");
  const dots = [];
  const rows = 11;
  for (let j = 0; j < rows; j++) {
    const depth = j / (rows - 1);
    const y = height * (0.95 - 0.62 * Math.pow(depth, 0.8));
    const spread = width * (0.98 - 0.55 * depth);
    const n = 40;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      let x = width / 2 + (t - 0.5) * spread;
      const lift = ph === "listen" ? envelope(t) * height * 0.32 * (1 - depth * 0.5) : 0;
      let o = 0.9 - depth * 0.6;
      if (ph === "think" || ph === "done") {
        const road = Math.abs(t - 0.5) < 0.09;
        o = road ? 0.95 - depth * 0.4 : 0.12;
        if (road) x = width / 2 + (t - 0.5) * spread * (1 - depth * 0.6);
      }
      if (ph === "rest") o *= 0.5;
      dots.push(<circle key={`${j}-${i}`} cx={x} cy={y - lift} r={2.6 - depth * 1.4} style={{ opacity: o }} />);
    }
  }
  return (
    <svg className={`vf vf-horizon is-${ph}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
      {dots}
      {ph === "done" ? <circle cx={width / 2} cy={height * 0.31} r={9} className="f-arrived" /> : null}
    </svg>
  );
}

/** Which phase a screen shows: listening hears, work thinks, a confirmed outcome is done. */
export function phaseOf(screen: string): Phase {
  if (screen === "listening" || screen === "clarify") return "listen";
  if (screen === "working" || screen === "changing" || screen === "readback" || screen === "sending") return "think";
  if (screen === "delivered") return "done";
  return "rest";
}
