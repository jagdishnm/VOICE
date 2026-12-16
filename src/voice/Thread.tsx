import type { CSSProperties } from "react";
import "./voice.css";

/** One stop on the Thread. Every status in VOICE is one of these five. */
export type StopState = "done" | "active" | "pending" | "unknown" | "fail";
export interface Stop {
  label: string;
  sub?: string;
  state: StopState;
}

const INK = "#f2f1ee";
const AMBER = "#f2b33d";
const FAINT = "#97928a";
const CONTROL = "#3a3733";
const RED = "#e5484d";
const GROUND = "#0e0d0c";

function Marker({ x, y, state, small }: { x: number; y: number; state: StopState; small?: boolean }) {
  const k = small ? 0.65 : 1;
  switch (state) {
    case "done":
      return <circle cx={x} cy={y} r={9 * k} fill={INK} />;
    case "active":
      return (
        <g>
          <circle cx={x} cy={y} r={15 * k} fill={GROUND} stroke={AMBER} strokeWidth={4} />
          <circle cx={x} cy={y} r={5 * k} fill={AMBER} />
        </g>
      );
    case "unknown":
      return <circle cx={x} cy={y} r={11 * k} fill={GROUND} stroke={FAINT} strokeWidth={3} strokeDasharray="2 5" />;
    case "fail":
      return (
        <g stroke={RED} strokeWidth={4} strokeLinecap="round">
          <line x1={x - 8 * k} y1={y - 8 * k} x2={x + 8 * k} y2={y + 8 * k} />
          <line x1={x + 8 * k} y1={y - 8 * k} x2={x - 8 * k} y2={y + 8 * k} />
        </g>
      );
    default:
      return <circle cx={x} cy={y} r={7 * k} fill={CONTROL} />;
  }
}

function edgeClass(i: number, n: number) {
  return i === 0 ? " is-first" : i === n - 1 ? " is-last" : "";
}

/** A drawn check, so it renders identically everywhere (not a text glyph). */
export function Check({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" style={{ display: "block" }}>
      <path d="M4 10.5l4 4 8-9" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The Thread as a journey: a line with stops, like a delivery tracker that never rounds up. */
export function ThreadJourney({ stops, width = 1248, small = false }: { stops: Stop[]; width?: number; small?: boolean }) {
  const pad = small ? 10 : 16;
  const y = small ? 14 : 24;
  const step = (width - pad * 2) / Math.max(1, stops.length - 1);
  const xs = stops.map((_, i) => pad + i * step);
  return (
    <div className={small ? "vx-thread is-sm" : "vx-thread"} style={{ width }}>
      <svg width={width} height={y * 2} aria-hidden="true">
        {stops.slice(1).map((s, i) => {
          const dashed = s.state === "unknown" || s.state === "fail";
          return (
            <line
              key={i}
              className={`vx-seg vx-seg-${s.state} ${dashed ? "vx-fadein" : "vx-draw"}`}
              pathLength={dashed ? undefined : 1}
              style={{ "--i": i } as CSSProperties}
              x1={xs[i]}
              x2={xs[i + 1]}
              y1={y}
              y2={y}
            />
          );
        })}
        {stops.map((s, i) => (
          <g key={i} className="vx-pop" style={{ "--i": i } as CSSProperties}>
            <Marker x={xs[i]} y={y} state={s.state} small={small} />
          </g>
        ))}
      </svg>
      <ol className="vx-stops" style={{ listStyle: "none", padding: 0, margin: small ? "8px 0 0" : "20px 0 0" }}>
        {stops.map((s, i) => (
          <li key={i} className={`vx-stop is-${s.state}${edgeClass(i, stops.length)}`} style={{ left: i === 0 ? 0 : i === stops.length - 1 ? width : xs[i] }}>
            <div className="vx-fadein" style={{ "--i": i } as CSSProperties}>
            <div className="vx-stop-l">{s.label}</div>
            {s.sub ? <div className="vx-stop-s">{s.sub}</div> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The Thread while listening: it carries the shape of Brent's voice. */
export function ThreadWave({ width = 1248, height = 112 }: { width?: number; height?: number }) {
  const mid = height / 2;
  let d = `M 0 ${mid}`;
  for (let x = 0; x <= width; x += 6) {
    const env = Math.sin((Math.PI * x) / width) ** 1.4;
    const amp = env * height * 0.44 * (0.55 + 0.45 * Math.sin(x * 0.021 + 1.3));
    d += ` L ${x} ${(mid + amp * Math.sin(x * 0.085)).toFixed(1)}`;
  }
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      <path d={d} className="vx-seg vx-seg-active" strokeLinejoin="round" />
    </svg>
  );
}

/** The Thread as today, 7 am to 8 pm: done so far in ink, now in amber, what's booked as stops. */
export function ThreadDay({ width = 1248, now, events, start = 7, end = 20 }: { width?: number; now: number; events: { h: number; label: string; sub: string }[]; start?: number; end?: number }) {
  const x = (h: number) => ((h - start) / (end - start)) * width;
  const y = 24;
  return (
    <div className="vx-thread" style={{ width }}>
      <svg width={width} height={48} aria-hidden="true" className="vx-fadein">
        <line className="vx-seg vx-seg-pending" x1={0} x2={width} y1={y} y2={y} />
        <line className="vx-seg vx-seg-done" x1={0} x2={x(now)} y1={y} y2={y} />
        <text x={x(now)} y={y - 26} textAnchor="middle" fill={AMBER} fontSize={20} fontFamily="Instrument Sans, sans-serif">Now</text>
        <circle cx={x(now)} cy={y} r={15} fill={GROUND} stroke={AMBER} strokeWidth={4} />
        <circle cx={x(now)} cy={y} r={5} fill={AMBER} />
        {events.map((e) => (
          <circle key={e.label} cx={x(e.h)} cy={y} r={8} fill={INK} />
        ))}
      </svg>
      <div className="vx-stops">
        {events.map((e) => (
          <div key={e.label} className="vx-stop" style={{ left: x(e.h), width: 200 }}>
            <div className="vx-stop-l">{e.label}</div>
            <div className="vx-stop-s">{e.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Two readers as two threads: Claude in amber, Gemini in ink. They run as one where they agree,
 * part where they differ, go dashed where both assume, and stop where nothing could be checked.
 */
export function ThreadCross({ width = 1248 }: { width?: number }) {
  const cps = [0.1, 0.32, 0.54, 0.74, 0.94].map((f) => f * width);
  const top = 30;
  const mid = 70;
  const bot = 110;
  const c = (x1: number, y1: number, x2: number, y2: number) => {
    const m = (x2 - x1) / 2;
    return ` C ${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`;
  };
  const claude = `M 0 ${mid} L ${cps[0]} ${mid}` + c(cps[0], mid, cps[1], top) + c(cps[1], top, cps[2], mid);
  const gemini = `M 0 ${mid} L ${cps[0]} ${mid}` + c(cps[0], mid, cps[1], bot) + c(cps[1], bot, cps[2], mid);
  const labels = [
    { x: cps[0], v: "Agree", d: "$4,500 a month, 12 months", cls: "" },
    { x: cps[1], v: "Differ, both right", d: "60 days’ notice for Northwind, 90 for you", cls: " is-active" },
    { x: cps[2], v: "Verified", d: "Northwind matches the public register", cls: "" },
    { x: cps[3], v: "Assumed", d: "Both read the fee as excluding Sales tax", cls: " is-unknown" },
    { x: cps[4], v: "Couldn’t check", d: "Schedule 2 is mentioned, not attached", cls: " is-unknown" },
  ];
  return (
    <div className="vx-thread" style={{ width }}>
      <svg width={width} height={150} viewBox={`0 -10 ${width} 150`} aria-hidden="true" className="vx-fadein">
        <path d={gemini} className="vx-seg" stroke={INK} />
        <path d={claude} className="vx-seg" stroke={AMBER} />
        <line className="vx-seg vx-seg-done" x1={cps[2]} x2={cps[3]} y1={mid} y2={mid} />
        <line className="vx-seg vx-seg-unknown" x1={cps[3]} x2={cps[4] - 36} y1={mid} y2={mid} />
        <circle cx={cps[0]} cy={mid} r={9} fill={INK} />
        <circle cx={cps[1]} cy={top} r={8} fill={AMBER} />
        <circle cx={cps[1]} cy={bot} r={8} fill={INK} />
        <text x={cps[1]} y={top - 18} textAnchor="middle" fill={AMBER} fontSize={20} fontFamily="Inter, sans-serif">Claude · 90 days</text>
        <text x={cps[1]} y={bot + 34} textAnchor="middle" fill={INK} fontSize={20} fontFamily="Inter, sans-serif">Gemini · 60 days</text>
        <rect x={cps[2] - 10} y={mid - 10} width={20} height={20} rx={4} fill={INK} />
        <rect x={cps[3] - 9} y={mid - 9} width={18} height={18} fill={GROUND} stroke={FAINT} strokeWidth={3} strokeDasharray="2 4" transform={`rotate(45 ${cps[3]} ${mid})`} />
        <circle cx={cps[4]} cy={mid} r={11} fill={GROUND} stroke={FAINT} strokeWidth={3} strokeDasharray="2 5" />
      </svg>
      <div className="vx-stops" style={{ height: 96 }}>
        {labels.map((l, i) => (
          <div key={l.v} className={`vx-stop${l.cls}${i === labels.length - 1 ? " is-last" : ""}`} style={{ left: i === labels.length - 1 ? width : l.x, width: 210 }}>
            <div className="vx-stop-l">{l.v}</div>
            <div className="vx-stop-s">{l.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
