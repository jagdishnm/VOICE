import type { CSSProperties } from "react";
import "../../../../src/voice/voice.css";
import "./narration.css";

export interface DirectionInfo {
  letter: string;
  name: string;
  idea: string;
  unique: string;
  inspiration: string;
  tradeoff: string;
  recommended?: boolean;
}

export const DIRECTIONS: Record<"A" | "B" | "C", DirectionInfo> = {
  A: {
    letter: "A",
    name: "Read-back, with the Thread",
    idea: "The screen is the script. What VOICE says is what Brent sees, and one line of light carries every status.",
    unique: "The Thread: Brent’s voice while he speaks, the underline of the words being read, then a delivery line that never rounds up.",
    inspiration: "Apple Music synced lyrics (the line fills as it is sung) and delivery trackers like DoorDash and talabat (one line, honest stops).",
    tradeoff: "The most trustworthy and the calmest; one thing at a time, so parallel work stays out of sight.",
    recommended: true,
  },
  B: {
    letter: "B",
    name: "Runbook",
    idea: "Every request is a short numbered checklist Brent can speak to, with the evidence in a panel beside it.",
    unique: "Sayable structure: “change two” edits line 2. While he is still talking, the task takes shape live in the panel (to, attach, file).",
    inspiration: "Linear: status marks told apart by shape, work grouped by state, a properties panel. Set in Atkinson Hyperlegible, made for low vision.",
    tradeoff: "The clearest for several jobs at once; the most like software, with more to read lying down.",
  },
  C: {
    letter: "C",
    name: "Envoy",
    idea: "Almost no interface. VOICE is a presence; the one solid thing is a paper slip it holds up, sealed with Brent’s initial.",
    unique: "The whole field changes colour with the state, captions are always on, the stop window is a ring around the seal, and the cross-check is two overlapping discs.",
    inspiration: "Sleep and wind-down screens like Flo and Apple Books (one calm object, colour set by the moment, a ring for time).",
    tradeoff: "Feels most like a trusted person; holds the least detail, so long documents need a fallback.",
  },
};

export function DirectionCard({ d, className, style }: { d: DirectionInfo; className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx vxn ${className ?? ""}`} style={style}>
      <span className="vxn-letter" aria-hidden="true">
        {d.letter}
      </span>
      <h1 className="vxn-h">
        {d.letter} · {d.name}
      </h1>
      <p className="vxn-p">
        {d.recommended ? <b style={{ color: "var(--text)", fontWeight: 500 }}>Recommended. </b> : null}
        {d.idea}
      </p>
      <div className="vxn-cols">
        <div className="vxn-col">
          <b>What only this one does</b>
          <span>{d.unique}</span>
        </div>
        <div className="vxn-col">
          <b>Inspired by, on Mobbin</b>
          <span>{d.inspiration}</span>
        </div>
        <div className="vxn-col">
          <b>Trade-off</b>
          <span>{d.tradeoff}</span>
        </div>
      </div>
    </div>
  );
}
