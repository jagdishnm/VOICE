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

/** Ember · Contour Halo, a gold ribbon after the reference: many hairlines form one band that loops
    around an open centre and twists, so it folds into light and opens again.
    listen: the ribbon breathes wide. think: it turns and tightens. done: it settles into a ring with a seal. */
export function ContourHalo({ size = 260, rings = 14, calm, phase, face }: { size?: number; rings?: number; calm?: boolean; phase?: Phase; face?: boolean }) {
  const ph: Phase = phase ?? (calm ? "rest" : "listen");
  const uid = useId().replace(/:/g, "");
  const c = size / 2;
  const small = size < 160;
  const lines = small ? 9 : Math.max(16, Math.round(rings * 1.4));
  const W0 = c * (ph === "listen" ? 0.44 : ph === "think" ? 0.3 : ph === "done" ? 0.16 : 0.12);
  const wob = ph === "listen" ? 0.1 : ph === "think" ? 0.06 : 0;
  const turn = ph === "think" ? 0.9 : 0;
  /* two ribbons, offset in phase, so they cross and interlace like the reference */
  const RIBBONS = ph === "done" || ph === "rest" ? [{ R: 0.72, ph0: 0, W: 1 }] : [{ R: 0.62, ph0: 0, W: 1 }, { R: 0.58, ph0: 2.1, W: 0.75 }];
  /* done: no twist, a perfectly round band of fine gold rings */
  const nDone = small ? 6 : 10;
  const donePaths = Array.from({ length: nDone }, (_, i) => (
    <circle key={`d${i}`} cx={c} cy={c} r={c * (0.6 + (0.14 * i) / (nDone - 1))} style={{ fill: "none", stroke: `url(#${uid}gold)`, strokeWidth: small ? 0.6 : 0.8, opacity: 0.35 + 0.55 * Math.sin((Math.PI * (i + 0.5)) / nDone) }} />
  ));
  const paths = ph === "done" ? donePaths : RIBBONS.flatMap((rb, ri) =>
    Array.from({ length: lines }, (_, i) => {
      const u = i / (lines - 1) - 0.5;
      const W = W0 * rb.W;
      let d = "";
      for (let a = 0; a <= 360; a += 3) {
        const th = (a * Math.PI) / 180;
        const tw = 3 * th + turn + rb.ph0;
        const base = c * rb.R * (1 + wob * Math.sin(2 * th + 0.6 + turn + rb.ph0) + wob * 0.4 * Math.sin(3 * th - 1.1 + rb.ph0));
        const rr = base + W * u * Math.cos(tw);
        const lift = W * u * Math.sin(tw) * 0.5;
        d += `${a ? "L" : "M"}${(c + rr * Math.cos(th)).toFixed(2)} ${(c + rr * Math.sin(th) * (ph === "done" ? 1 : 0.92) + lift).toFixed(2)}`;
      }
      const edge = 1 - Math.abs(u) * 1.3;
      return <path key={`${ri}-${i}`} d={d + "Z"} style={{ fill: "none", stroke: `url(#${uid}gold)`, strokeWidth: small ? 0.6 : 0.8, opacity: (ri ? 0.6 : 0.95) * (0.45 + 0.55 * edge) }} />;
    }),
  );
  return (
    <svg className={`vf vf-halo vf-ribbon is-${ph}`} viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${uid}gold`} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset="0.35" stopColor="#f6c453" />
          <stop offset="0.7" stopColor="#e0902a" />
          <stop offset="1" stopColor="#ffd98a" />
        </linearGradient>
        <filter id={`${uid}glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={size * 0.02} />
        </filter>
      </defs>
      <g filter={`url(#${uid}glow)`} opacity={ph === "rest" ? 0.15 : ph === "done" ? 0.2 : 0.3}>{paths}</g>
      <g opacity={ph === "rest" ? 0.55 : 1}>{paths}</g>
      {face ? (
        <path d={`M${c - c * 0.2} ${c - c * 0.16} v${c * 0.1} M${c + c * 0.2} ${c - c * 0.16} v${c * 0.1} M${c} ${c - c * 0.12} v${c * 0.22} q0 ${c * 0.06} ${-c * 0.06} ${c * 0.06} M${c - c * 0.18} ${c + c * 0.22} q${c * 0.18} ${c * 0.12} ${c * 0.36} 0`} style={{ fill: "none", stroke: "#f6c453", strokeWidth: Math.max(2, size * 0.022), strokeLinecap: "round", strokeLinejoin: "round", filter: `drop-shadow(0 0 ${size * 0.03}px rgba(246,196,83,0.55))` }} />
      ) : null}
      {ph === "done" ? (
        <>
          <circle cx={c} cy={c} r={c * 0.36} style={{ fill: "none", stroke: `url(#${uid}gold)`, strokeWidth: Math.max(1.6, size * 0.016), filter: `drop-shadow(0 0 ${size * 0.03}px rgba(246,196,83,0.45))` }} />
          <path d={`M${c - c * 0.15} ${c + c * 0.005} L${c - c * 0.045} ${c + c * 0.11} L${c + c * 0.16} ${c - c * 0.1}`} style={{ fill: "none", stroke: "#f6c453", strokeWidth: Math.max(2.2, size * 0.028), strokeLinecap: "round", strokeLinejoin: "round" }} />
        </>
      ) : null}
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

/** Daylight listening light, after the reference: red, green, blue and cyan lobes of different
    widths and rhythms, centred like a voice, overlapping into new colours. */
type Wave = { c: string; f: number; p: number; a: number; c0: number; wd: number };
const WAVES: Wave[] = [
  { c: "#ff3b4e", f: 3.2, p: 0.4, a: 0.7, c0: 0.34, wd: 0.34 },
  { c: "#2fd47a", f: 3.6, p: 2.2, a: 0.64, c0: 0.64, wd: 0.32 },
  { c: "#2a5cff", f: 2.6, p: 1.1, a: 1, c0: 0.5, wd: 0.26 },
  { c: "#55c8ff", f: 4.2, p: 3.4, a: 0.72, c0: 0.46, wd: 0.36 },
  { c: "#b84dff", f: 3.3, p: 4.6, a: 0.52, c0: 0.56, wd: 0.24 },
];
/** Daylight · Tide, an aurora ribbon. Four translucent strands of Daylight's tints swell into lenses
    as Brent speaks, overlap into new colours and taper to a point at each end, over a soft halo.
    listen: strands swell. think: they braid low and close. done: they join into one calm band. */
const TIDE_STRANDS = [
  { f: 2.8, p: 0.3, a: 1 },
  { f: 3.6, p: 1.9, a: 0.8 },
  { f: 2.3, p: 3.4, a: 0.9 },
  { f: 4.1, p: 5.0, a: 0.66 },
];
export function Tide({ width = 900, height = 200, calm, phase, colors = ["#3f97d6", "#4fc0b8", "#f0a24a", "#e2668c"] }: { width?: number; height?: number; calm?: boolean; phase?: Phase; colors?: string[] }) {
  const ph: Phase = phase ?? (calm ? "rest" : "listen");
  const uid = useId().replace(/:/g, "");
  const mid = height / 2;
  const small = width < 200;
  const step = Math.max(2, Math.round(width / 160));
  const amp = ph === "listen" ? 0.46 : ph === "think" ? 0.2 : 0.02;
  const lens = (i: number) => {
    const S = TIDE_STRANDS[i];
    let top = "";
    let bot = "";
    for (let x = 0; x <= width; x += step) {
      const t = x / width;
      const att = Math.pow(Math.sin(Math.PI * t), 1.8);
      const k = ph === "think" ? Math.sin(2 * Math.PI * (1.4 * t) + S.p * 0.5) : Math.sin(2 * Math.PI * S.f * t + S.p);
      const a = Math.abs(k) * att * height * amp * S.a + (ph === "think" ? height * 0.02 * att : 0);
      const off = ph === "think" ? height * 0.12 * Math.sin(2 * Math.PI * 1.1 * t + i * 1.4) * att : 0;
      top += `${x ? "L" : "M"}${x} ${(mid + off - a).toFixed(1)}`;
      bot = `L${x} ${(mid + off + a).toFixed(1)}` + bot;
    }
    return top + bot + "Z";
  };
  const strands = TIDE_STRANDS.map((_, i) => i);
  /** One coloured lobe train: mirrored lenses under a centred envelope. */
  const wave = (w: Wave, k: number) => {
    let top = "";
    let bot = "";
    for (let x = 0; x <= width; x += step) {
      const t = x / width;
      const env = Math.exp(-Math.pow((t - w.c0) / w.wd, 2)) * Math.pow(Math.sin(Math.PI * t), 0.6);
      const lobe = Math.abs(Math.sin(2 * Math.PI * w.f * t + w.p));
      const a = lobe * env * height * (ph === "think" ? 0.16 : 0.48) * w.a * k;
      top += `${x ? "L" : "M"}${x} ${(mid - a).toFixed(1)}`;
      bot = `L${x} ${(mid + a).toFixed(1)}` + bot;
    }
    return top + bot + "Z";
  };
  return (
    <svg className={`vf vf-tide is-${ph}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        {colors.map((c, i) => (
          <linearGradient key={i} id={`${uid}c${i}`} x1="0" y1="0" x2={width} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={c} stopOpacity={0} />
            <stop offset="0.3" stopColor={c} stopOpacity={1} />
            <stop offset="0.7" stopColor={c} stopOpacity={1} />
            <stop offset="1" stopColor={c} stopOpacity={0} />
          </linearGradient>
        ))}
        <linearGradient id={`${uid}band`} x1="0" y1="0" x2={width} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.05" stopColor="#ff3b4e" />
          <stop offset="0.32" stopColor="#55c8ff" />
          <stop offset="0.5" stopColor="#2a5cff" />
          <stop offset="0.68" stopColor="#b84dff" />
          <stop offset="0.95" stopColor="#2fd47a" />
        </linearGradient>
        <linearGradient id={`${uid}sheen`} x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.85} />
          <stop offset="0.42" stopColor="#ffffff" stopOpacity={0.18} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}capsheen`} x1="0" y1={mid - 9} x2="0" y2={mid + 9} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.75} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={0.05} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}vfade`} x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
          <stop offset="0.04" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="0.26" stopColor="#ffffff" stopOpacity={0.55} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="0.74" stopColor="#ffffff" stopOpacity={0.55} />
          <stop offset="0.96" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <mask id={`${uid}soften`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <rect x="0" y="0" width={width} height={height} fill={`url(#${uid}vfade)`} />
        </mask>
        <radialGradient id={`${uid}core`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity={0.45} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
        <filter id={`${uid}wglow`} x="-10%" y="-80%" width="120%" height="260%">
          <feGaussianBlur stdDeviation={height * 0.05} />
        </filter>
        <filter id={`${uid}wsoft`} x="-10%" y="-80%" width="120%" height="260%">
          <feGaussianBlur stdDeviation={height * 0.014} />
        </filter>
        <linearGradient id={`${uid}line`} x1="0" y1="0" x2={width} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="0.12" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="0.88" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <filter id={`${uid}soft`} x="-10%" y="-40%" width="120%" height="180%">
          <feGaussianBlur stdDeviation={height * 0.01} />
        </filter>
        <filter id={`${uid}blur`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation={height * 0.09} />
        </filter>
      </defs>
      {ph === "done" || ph === "rest" ? (
        /* Settled: the colours lie still in one smooth lens of light around a bright line. No ripples. */
        <g opacity={ph === "rest" ? 0.45 : 1}>
          <ellipse cx={width / 2} cy={mid} rx={width * 0.44} ry={height * (ph === "done" ? 0.11 : 0.05)} fill={`url(#${uid}band)`} opacity={0.55} filter={small ? undefined : `url(#${uid}wglow)`} />
          <ellipse cx={width / 2} cy={mid} rx={width * 0.42} ry={height * (ph === "done" ? 0.045 : 0.02)} fill={`url(#${uid}band)`} opacity={0.9} filter={small ? undefined : `url(#${uid}wsoft)`} />
          <path d={`M0 ${mid} H${width}`} stroke={`url(#${uid}line)`} strokeWidth={small ? 1.6 : Math.max(2.4, height * 0.022)} strokeLinecap="round" filter={small ? undefined : `url(#${uid}wsoft)`} />
          <path d={`M0 ${mid} H${width}`} stroke={`url(#${uid}line)`} strokeWidth={small ? 0.9 : Math.max(1.4, height * 0.012)} strokeLinecap="round" />
        </g>
      ) : (
        <>
          {/* Siri-style light: saturated lobes overlap, a glow behind, luminous cores, one bright line */}
          <g filter={small ? undefined : `url(#${uid}wglow)`} opacity={small ? 0 : 0.75}>
            {WAVES.map((w, i) => <path key={i} d={wave(w, 1)} fill={w.c} />)}
          </g>
          <g>
            {WAVES.map((w, i) => <path key={i} d={wave(w, 1)} fill={w.c} opacity={0.62} />)}
          </g>
          <g filter={small ? undefined : `url(#${uid}wsoft)`}>
            {WAVES.map((w, i) => <path key={i} d={wave(w, 0.42)} fill="#ffffff" opacity={0.42} />)}
          </g>
          <path d={`M0 ${mid} H${width}`} stroke={`url(#${uid}line)`} strokeWidth={small ? 1.4 : Math.max(2, height * 0.018)} strokeLinecap="round" filter={small ? undefined : `url(#${uid}wsoft)`} />
          <path d={`M0 ${mid} H${width}`} stroke={`url(#${uid}line)`} strokeWidth={small ? 0.8 : Math.max(1.2, height * 0.009)} strokeLinecap="round" />
        </>
      )}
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
