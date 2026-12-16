import type { CSSProperties } from "react";
import "../../../../src/voice/voice.css";
import "./narration.css";

const RULES = [
  { t: "Only Brent can approve", s: "On the ceiling, approvals are spoken prompts in quotes. Anyone in the room can stop or cancel." },
  { t: "Stop is always reachable", s: "While VOICE is mid-action the top-right says how; timed windows carry a Stop button." },
  { t: "It says what it heard", s: "“I heard you say ‘send it’” before anything leaves." },
  { t: "Status never rounds up", s: "Sent, delivered, read and filed are separate, and “unknown” is a designed state." },
  { t: "Failure is designed", s: "What failed, what didn’t happen, and one fix that changes only one thing." },
  { t: "One type scale, no decoration", s: "240 · 160 · 112 · 72 · 44 · 26 · 20. No gradients, glows, glass or hairlines." },
];

export default function Intro({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx vxn ${className ?? ""}`} style={style}>
      <h1 className="vxn-h">Three directions for VOICE, one set of rules.</h1>
      <p className="vxn-p">A, B and C look and feel different. They behave identically, because these rules came out of the reviews and every direction keeps them.</p>
      <div className="vxn-cols">
        {RULES.map((r) => (
          <div className="vxn-col" key={r.t}>
            <b>{r.t}</b>
            <span>{r.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
