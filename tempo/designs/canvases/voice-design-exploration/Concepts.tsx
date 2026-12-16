import type { CSSProperties, ReactNode } from "react";
import { Thread } from "../../../../src/voice/r5/Signature";
import { ContourHalo, Dial, DotField, DotHorizon, Terrain, Tide } from "../../../../src/voice/VoiceForms";
import "../../../../src/voice/r5/r5.css";
import "./concepts.css";

type P = { className?: string; style?: CSSProperties };
type Ph = "listen" | "think" | "done";
type Concept = { key: string; dir: string; name: string; idea: string; acts: [string, string, string]; from: string; tone: "night" | "navy" | "ember" | "day" | "ink" | "slate" | "wax"; draw: (p: Ph) => ReactNode };

const ALL: Concept[] = [
  { key: "sig", dir: "Signature · recommended", name: "Silk Thread", idea: "VOICE is one thread. Many strands carry Brent’s voice, braid while it thinks, and resolve into a single line that is signed and tied off.", acts: ["A ribbon of hairlines", "Strands braid into one", "One line, tied off"], from: "Fine-line ribbon waves", tone: "night", draw: (p) => <Thread state={p} /> },
  { key: "con", dir: "Console", name: "Dot Field", idea: "VOICE is an instrument panel. The same matrix that meters Brent’s voice scans while it works and lights up a tick when the task is confirmed.", acts: ["Columns meter his voice", "A scan band sweeps", "The dots become a tick"], from: "Dot-matrix recorders, dot walls", tone: "navy", draw: (p) => <DotField cols={22} rows={9} width={220} height={96} phase={p} /> },
  { key: "emb", dir: "Ember", name: "Contour Halo", idea: "VOICE is a warm hearth. Contours ripple out as Brent speaks, twist into a slow vortex while it works, and press into a wax seal when it’s done.", acts: ["Contours ripple", "A slow vortex", "Pressed into a seal"], from: "Rings and contour meshes", tone: "ember", draw: (p) => <ContourHalo size={112} rings={12} phase={p} /> },
  { key: "day", dir: "Daylight", name: "Tide", idea: "VOICE is a row of morning light. Rounded capsules rise with his words, a slow swell travels while it thinks, and they join into one calm band when it’s done.", acts: ["Capsules rise", "A swell travels", "One calm band"], from: "Capsule voice meters (Alexa, Meta AI)", tone: "day", draw: (p) => <Tide width={220} height={96} phase={p} /> },
  { key: "r1", dir: "Round 1 · Read-back", name: "Terrain", idea: "VOICE maps the request like land. A range rises with each phrase, gathers into one summit, and leaves a single marked peak.", acts: ["A range rises", "One summit forms", "The peak is marked"], from: "Wireframe sound terrain", tone: "ink", draw: (p) => <Terrain width={220} height={90} lines={14} phase={p} /> },
  { key: "r2", dir: "Round 2 · Runbook", name: "Dial", idea: "VOICE is a precise instrument. The ring records what it heard, fills step by step while it works, and closes with a tick.", acts: ["The arc records", "Steps fill in order", "The ring closes"], from: "Circular record dials", tone: "slate", draw: (p) => <Dial size={96} phase={p} /> },
  { key: "r3", dir: "Round 3 · Envoy", name: "Dot Horizon", idea: "VOICE is a messenger. The field lifts with Brent’s words, forms a road to the horizon, and one bright point arrives.", acts: ["The field lifts", "A road forms", "The message arrives"], from: "Perspective dot planes", tone: "wax", draw: (p) => <DotHorizon width={220} height={96} phase={p} /> },
];

export function VoiceConcepts({ only, title, n, className, style }: P & { only?: string[]; title?: string; n?: string }) {
  const list = only ? only.map((k) => ALL.find((c) => c.key === k)).filter((c): c is Concept => !!c) : ALL;
  return (
    <div className={`vcon ${only ? "is-pair" : ""} ${className ?? ""}`} style={style}>
      <header>
        <span>{n ?? "Voice concepts · one per variation"}</span>
        <h1>{title ?? "One object per variation, from listening to done."}</h1>
        <p>Most voice products only draw listening: bars, dots, an orb, then a spinner (Mobbin: Alexa, Meta AI, Brainly, Headspace, TikTok). Here each variation has one object that carries the whole act. It hears Brent, thinks, and visibly completes, so a thought becoming an action is something you can watch. All are driven by the same speech, and Brent’s words are always shown as text.</p>
      </header>
      <div className="vcon-grid">
        {list.map((c) => (
          <section key={c.key} className={`vcon-card t-${c.tone}`}>
            <div className="vcon-draw">
              {(["listen", "think", "done"] as Ph[]).map((ph, i) => (
                <figure key={ph}>
                  <div>{c.draw(ph)}</div>
                  <figcaption>
                    <b>{["Listen", "Think", "Done"][i]}</b>
                    {c.acts[i]}
                  </figcaption>
                </figure>
              ))}
            </div>
            <small>{c.dir}</small>
            <b>{c.name}</b>
            <span>{c.idea}</span>
            <em>From: {c.from}</em>
          </section>
        ))}
      </div>
    </div>
  );
}
