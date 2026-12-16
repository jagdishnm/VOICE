import type { CSSProperties } from "react";
import "../../../../src/voice/voice.css";
import "./narration.css";

const FINDINGS = [
  { app: "Claude and ChatGPT", what: "Voice is an orb, or “Start talking” in small grey type. What it heard sits in a small italic line in a corner.", take: "Show his words, at reading size." },
  { app: "Perplexity and Gemini", what: "Agent progress is small text: “Awaiting response”, “Ready in a few mins”. Subtitles and interrupting are settings toggles.", take: "Captions and “stop” are always on." },
  { app: "ChatGPT", what: "“Working for 21s” over a collapsed log of every step. Honest, but nobody reads a log lying down.", take: "Show the few steps that matter." },
  { app: "DoorDash, Erewhon, talabat", what: "One line with stops (ordered, preparing, on the way, delivered) and a time promise, read in a glance.", take: "Every request is a delivery." },
  { app: "X Card", what: "“No tracking yet. Available once it ships.” Not knowing is a designed state, not an empty one.", take: "Unknown is drawn, never hidden." },
  { app: "Swiggy and talabat on the lock screen", what: "A single progress line does all the work in a Live Activity, with no extra chrome.", take: "The same Thread on iPhone." },
];

export default function Research({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx vxn ${className ?? ""}`} style={style}>
      <h1 className="vxn-h">Assistants show that they’re busy. Delivery apps show where things are.</h1>
      <p className="vxn-p">From competitor screens on Mobbin, December 2026.</p>
      <div className="vxn-cols">
        {FINDINGS.map((f) => (
          <div className="vxn-col" key={f.app}>
            <b>{f.app}</b>
            <span>{f.what}</span>
            <em>{f.take}</em>
          </div>
        ))}
      </div>
    </div>
  );
}
