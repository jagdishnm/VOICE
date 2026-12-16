import type { CSSProperties } from "react";
import "../../../../src/voice/voice.css";
import "./narration.css";
import { ThreadJourney, type StopState } from "../../../../src/voice/Thread";

const ROWS: { state: StopState; t: string; s: string }[] = [
  { state: "active", t: "Amber ring: now", s: "Listening, reading, or waiting for you" },
  { state: "done", t: "Ink: really done", s: "Confirmed by the other end" },
  { state: "pending", t: "Grey dot: not yet", s: "Will happen, hasn’t yet" },
  { state: "unknown", t: "Dashed: unknown", s: "Can’t be known, and VOICE says so" },
  { state: "fail", t: "Red cross: didn’t happen", s: "Or needs Brent to check" },
];

export default function System({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx vxn ${className ?? ""}`} style={style}>
      <h1 className="vxn-h">Five states, told apart by shape before colour.</h1>
      <div className="vxn-rows">
        {ROWS.map((r) => (
          <div className="vxn-row" key={r.t}>
            <div>
              <b>{r.t}</b>
              <span>{r.s}</span>
            </div>
            <ThreadJourney width={720} small stops={[{ label: "", state: "done" }, { label: "", state: r.state }]} />
          </div>
        ))}
      </div>
    </div>
  );
}
