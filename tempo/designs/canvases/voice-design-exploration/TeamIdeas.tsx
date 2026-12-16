import type { CSSProperties } from "react";
import "../../../../src/voice/voice.css";
import "./narration.css";

const IDEAS = [
  { t: "Change, then a new yes", s: "“Change the time to 11” changes only that, reads back only what changed, and marks Version 2 as needing a new yes." },
  { t: "“Maybe later” isn’t a yes", s: "An unclear answer sends nothing and keeps the draft safe, and VOICE says so." },
  { t: "“Say” on every prompt", s: "Spoken prompts carry a visible “Say”, with “Or say it your own way” beside them." },
  { t: "Decisions first in the morning", s: "Two decisions with who they’re from, then what to know today, then what can wait." },
  { t: "From you to Sam", s: "Delivery reads as a journey between two people, and “Opened: not available” is said plainly." },
  { t: "Done, now, next", s: "Direction B shows the conversation as a short log of what happened, what’s happening and what comes next." },
];

export default function TeamIdeas({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx vxn ${className ?? ""}`} style={style}>
      <h1 className="vxn-h">Taken from the team’s own explorations.</h1>
      <p className="vxn-p">These ideas came from the 26 screens shared on 16 December and are now part of all three directions.</p>
      <div className="vxn-cols">
        {IDEAS.map((i) => (
          <div className="vxn-col" key={i.t}>
            <b>{i.t}</b>
            <span>{i.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
