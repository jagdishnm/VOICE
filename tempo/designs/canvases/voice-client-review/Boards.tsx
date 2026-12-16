import type { CSSProperties, ReactNode } from "react";
import { SCENES, Letter, Decisions, Commands } from "../../../../src/voice/r4/scenes";
import type { R4Screen } from "../../../../src/voice/r4/scenes";
import { Signature, StatusMark, TheLine, Thread, type Look, type ThreadState } from "../../../../src/voice/r5/Signature";
import { CoreJourney } from "../../../../src/voice/r5/Prototype";
import { R5Phone, R5Watch } from "../../../../src/voice/r5/Devices";
import "../../../../src/voice/r5/r5.css";
import { Ceiling } from "../../../../src/voice/Ceiling";
import { CeilingB } from "../../../../src/voice/CeilingB";
import { CeilingC } from "../../../../src/voice/CeilingC";
import { Ember, Daylight } from "../../../../src/voice/r4/Looks";
import { Tide, ContourHalo } from "../../../../src/voice/VoiceForms";
import "./client.css";

type P = { className?: string; style?: CSSProperties };

function Board({ n, title, lede, wide, children, className, style }: P & { n: string; title: string; lede?: string; wide?: "is-wide" | "is-xwide"; children: ReactNode }) {
  return (
    <div className={`r5k vcr ${wide ?? ""} ${className ?? ""}`} style={style}>
      <header className="vcr-head">
        <span className="vcr-n">{n}</span>
        <h1 className="vcr-h">{title}</h1>
        {lede ? <p className="vcr-lede">{lede}</p> : null}
      </header>
      {children}
    </div>
  );
}

function Thumb({ scale, children }: { scale: number; children: ReactNode }) {
  return (
    <div className="vcr-thumb" style={{ width: 1440 * scale, height: 900 * scale, flex: "none", overflow: "hidden" }}>
      <div style={{ zoom: scale, width: 1440, height: 900 }}>{children}</div>
    </div>
  );
}

/* ---------- 01 Product principles ---------- */
const PRINCIPLES = [
  { t: "A yes belongs to one version", d: "If VOICE changes the time, the recipient, an attachment or a word, the old yes no longer counts. Version 2 needs a new yes.", s: "Moment 1 · Approval" },
  { t: "Only a clear yes counts", d: "“Maybe later”, silence, or a voice VOICE can’t confirm is never consent. The draft is kept exactly as it was, and VOICE says so.", s: "Moment 1 · Approval" },
  { t: "Say only what is true", d: "Sent, delivered, opened and filed are separate facts, each with its evidence. When a service can’t report one, VOICE says it doesn’t know.", s: "Moment 4 · Progress" },
  { t: "Models believe, sources verify", d: "Two AIs agreeing is not proof. Only a named source, a clause or a public register, counts as verified. Unknowns are named, not hidden.", s: "Moment 5 · Cross-check" },
  { t: "Brent approves. Anyone can pause.", d: "Everything works by voice alone. Anyone nearby can pause; a pause keeps the draft and its state. Only Brent can resume, send or cancel.", s: "Moment 2 · Listening" },
  { t: "Recognising isn’t proving", d: "A familiar voice can be replayed or overheard. For payments and signatures, Brent confirms with Face ID on his iPhone; an unlocked Watch isn’t proof. Doubt pauses; it never guesses.", s: "Moment 6 · iPhone and Watch" },
];

export function Principles(p: P) {
  return (
    <Board {...p} n="01 — Product principles" title="VOICE never acts on an assumption." lede="A chief of staff Brent can trust without touching anything. It listens, prepares, asks, executes and proves what happened. Brent is reclined under an overhead screen with limited use of his hands; these six rules are the product, and the screens only show them.">
      <div className="vcr-story" aria-label="The core story">
        {["Listens", "Understands", "Prepares", "Asks", "Executes", "Confirms"].map((w, i, a) => (
          <span key={w} style={{ display: "contents" }}>
            <span className={w === "Asks" ? "is-ask" : undefined}>{w}</span>
            {i < a.length - 1 ? <i /> : null}
          </span>
        ))}
      </div>
      <div className="vcr-pr">
        {PRINCIPLES.map((x) => (
          <div key={x.t}>
            <b>{x.t}</b>
            <span>{x.d}</span>
            <em>{x.s}</em>
          </div>
        ))}
      </div>
    </Board>
  );
}

/* ---------- 02 Direction comparison ---------- */
const DIRS: { name: string; tag: string; rec?: boolean; proves: string; risk: string; look: (s: R4Screen) => ReactNode }[] = [
  { name: "Signature", tag: "Direction 01 · Recommended", rec: true, proves: "Calm, personal, distinctive. One thing at a time; VOICE is a line that ends in Brent’s signature, and vermilion only ever means “your yes”.", risk: "The most restrained, so it depends on the type and the line being executed precisely.", look: (s) => <Signature screen={s} /> },
  { name: "Daylight", tag: "Direction 02", proves: "Friendly and open, for the day. Warm morning paper, Hanken Grotesk, and an aurora of soft light that swells with Brent’s voice.", risk: "An aurora waveform is close to Siri’s, and a bright screen is hard on the eyes in a dark room at night.", look: (s) => <Daylight screen={s} /> },
  { name: "Ember", tag: "Direction 03", proves: "Warm and human, for the evening. A dark room, Instrument Sans, and one glowing ember that is VOICE. During the stop window its ring drains, so the time left to stop is the light itself.", risk: "The halo can read as an orb, the category default. Two columns hold less, so long letters scroll on the card.", look: (s) => <Ember screen={s} /> },
];

const CMP_SCREENS: [R4Screen, string][] = [
  ["listening", "Listening"],
  ["yourTurn", "Your turn"],
  ["sending", "Sending, stop window"],
  ["delivered", "Delivered"],
];

export function Comparison(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="02 — Three directions, one product" title="Three personalities for the same VOICE. We recommend Signature." lede="Same content, same states, same hierarchy and the same ceiling display. Only the visual expression changes. Shown on four moments of the same journey: hearing Brent, asking for his yes, the window to stop, and confirming what happened.">
      <div className="vcr-cmp">
        {DIRS.map((d) => (
          <div key={d.name} className={`vcr-cmp-row${d.rec ? " is-rec" : ""}`}>
            <div className="vcr-cmp-txt">
              <small className={d.rec ? undefined : "is-quiet"}>{d.tag}</small>
              <h3>{d.name}</h3>
              <p>
                <b>Proves.</b> {d.proves}
              </p>
              <p>
                <b>Risk.</b> {d.risk}
              </p>
            </div>
            {CMP_SCREENS.map(([k, label]) => (
              <figure key={k} className="vcr-cmp-shot">
                <Thumb scale={0.26}>{d.look(k)}</Thumb>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <p className="vcr-note">Shared by all three: sample content, information hierarchy, approval logic, voice commands, status definitions, accessibility and the order of the journey. Earlier explorations (Read-back, Runbook, Envoy, Console) are kept in the exploration file.</p>
    </Board>
  );
}

/* ---------- 03 Foundations ---------- */
const TOKENS = [
  { c: "#0e0e0d", n: "Night", u: "Ground. The ceiling, never pure black." },
  { c: "#161614", n: "Surface", u: "Objects VOICE shows: tables, keys." },
  { c: "#1f1e1b", n: "Raised", u: "Rows inside a surface." },
  { c: "#f2eee6", n: "Bone", u: "Words, paper, confirmed. 16.7:1 on Night (measured)." },
  { c: "#a39e94", n: "Stone", u: "Secondary text, metadata. 7.2:1 on Night (measured)." },
  { c: "#ff5c39", n: "Vermilion", u: "Waiting for Brent’s yes. Nowhere else." },
  { c: "#f2555a", n: "Alarm", u: "Failed. Always with a broken shape." },
];

export function Foundations(p: P) {
  return (
    <Board {...p} n="09 — Signature system · Foundations" title="One set of foundations behind every screen." lede="Colour, type roles, spacing and status are defined once here. Every screen in the core experience uses only these.">
      <div className="vcr-fd">
        <div>
          <h2>Colour</h2>
          <div className="vcr-tok">
            {TOKENS.map((t) => (
              <div key={t.n}>
                <i style={{ background: t.c }} />
                <p>
                  <b>{t.n}</b>
                  <span>{t.u}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2>Type roles: one typeface, built for low vision</h2>
          <div className="vcr-roles">
            <div>
              <small>VOICE’s spoken message · Atkinson Next SemiBold 80 / 54, tight</small>
              <p className="is-say">Your reply to Sam is ready.</p>
            </div>
            <div>
              <small>Brent’s transcribed request · Atkinson Next Regular 58, quoted</small>
              <p className="is-heard">“Reply to Sam. Tuesday works.”</p>
            </div>
            <div>
              <small>Document content · Atkinson Next Regular 27, on paper</small>
              <p className="is-doc">Hi Sam, Tuesday works.</p>
            </div>
            <div>
              <small>Status and metadata · Atkinson Next 18–22</small>
              <p className="is-meta">Your turn · Tue, Dec 15 · 9:41 am MST</p>
            </div>
            <div>
              <small>Actions · Atkinson Next SemiBold 25, 66px pills</small>
              <p className="is-act">
                <span className="r4-cmd is-spoken is-primary" style={{ height: 52, padding: "0 22px", fontSize: 20, borderRadius: 26, background: "#ff5c39", color: "#1a0a04", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
                  <small style={{ fontSize: 13 }}>Say</small>“Send it”
                </span>
              </p>
              <em>Nothing on the ceiling is smaller than 18px.</em>
            </div>
          </div>
        </div>
        <div className="vcr-sp">
          <div>
            <h2>Spacing scale</h2>
            <div className="vcr-scale">
              {[4, 8, 12, 16, 24, 32, 48, 72, 96].map((v) => (
                <div key={v}>
                  <i style={{ height: v }} />
                  {v}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2>Ceiling frame · 1440 × 900</h2>
            <div className="vcr-frame">
              <span style={{ top: "5%", height: "4%" }}>Status · 36</span>
              <span style={{ top: "13%", height: "55%" }}>Stage · one sentence or one object</span>
              <span style={{ top: "72%", height: "9%" }}>The Line · 92</span>
              <span style={{ top: "84%", height: "9%" }}>Caption and actions · 76</span>
            </div>
            <div className="vcr-list" style={{ marginTop: 12 }}>
              <span>
                <b>Margins</b> 96 left and right, 46 top, 40 bottom.
              </span>
              <span>
                <b>Radius</b> 12 paper · 14 rows · 28 surfaces · pills for actions.
              </span>
              <span>
                <b>Elevation</b> Nothing floats at rest: the paper is one tone step from night. No glows, no gradients.
              </span>
            </div>
          </div>
          <div>
            <h2>Status, by shape first</h2>
            <div className="vcr-status">
              {[
                ["tone-idle", "Resting"],
                ["tone-work", "Working"],
                ["tone-listen", "Listening"],
                ["tone-turn", "Your yes"],
                ["tone-done", "Confirmed"],
                ["tone-fail", "Failed"],
              ].map(([t, l]) => (
                <div key={l} className={t} style={{ ["--tone" as string]: t === "tone-turn" ? "#ff5c39" : t === "tone-fail" ? "#f2555a" : t === "tone-idle" ? "#a39e94" : "#f2eee6" }}>
                  <StatusMark done={t === "tone-done"} />
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Board>
  );
}

/* ---------- 03 Components ---------- */
export function Components(p: P) {
  return (
    <Board {...p} n="09 — Signature system · Components" title="Eight components express every state. No screen has its own." lede="Each state on the core experience is one of these components in a different variant. Listed with when to use it and when not to.">
      <div className="vcr-cp">
        <section>
          <header>
            <b>Voice state header</b>
            <span>Always top left: what VOICE is doing, in words and a shape. Not for instructions.</span>
          </header>
          <div className="vcr-demo">
            {[
              ["tone-idle", "Nothing needs you", "#a39e94"],
              ["tone-listen", "Listening", "#f2eee6"],
              ["tone-work", "Working, about 5 seconds", "#f2eee6"],
              ["tone-turn", "Your turn", "#ff5c39"],
              ["tone-fail", "Didn’t reach Sam", "#f2555a"],
            ].map(([t, l, c]) => (
              <span key={l} className={`vcr-pill ${t}`} style={{ ["--tone" as string]: c }}>
                <StatusMark />
                {l}
              </span>
            ))}
          </div>
        </section>
        <section>
          <header>
            <b>Spoken message and transcript</b>
            <span>VOICE in SemiBold; Brent in Regular, quoted, unfinished words in stone. Never both at full size on one screen.</span>
          </header>
          <div className="vcr-demo is-col">
            <p className="r5-say" style={{ fontSize: 44, lineHeight: 1.05 }}>
              Sent and delivered.
            </p>
            <p className="r5-heard" style={{ fontSize: 30 }}>
              “Reply to Sam. Tuesday works.<span> Send him the signed…</span>”
            </p>
          </div>
        </section>
        <section>
          <header>
            <b>Approval summary (the paper)</b>
            <span>The exact recipient, words, attachment and destination: the only light object. Variants: waiting, reading, version 2, draft.</span>
          </header>
          <div className="vcr-demo">
            <div className="r5-sheet" style={{ zoom: 0.74, width: 740 }}>
              <Letter mode="changed" />
            </div>
          </div>
        </section>
        <section>
          <header>
            <b>Spoken action control</b>
            <span>One “Say” for the group, every word quoted. Vermilion only for a spoken yes; outline for everything else.</span>
          </header>
          <div className="vcr-demo r5 tone-turn">
            <Commands cmds={[{ word: "Send it", spoken: true, primary: true }, { word: "Change", spoken: true }, { word: "Cancel", spoken: true }]} />
          </div>
        </section>
        <section>
          <header>
            <b>The Line</b>
            <span>One per screen, always above the caption. Variants by shape: rest, voice, reading, signature, unsigned, doubt.</span>
          </header>
          <div className="vcr-demo is-col">
            {(["rest", "listening", "readback", "yourTurn", "notAYes", "notSure"] as R4Screen[]).map((k) => (
              <TheLine key={k} screen={k} s={SCENES[k]} />
            ))}
          </div>
        </section>
        <section>
          <header>
            <b>Outcome stations</b>
            <span>Only when it answers “what happened, what is waiting, what can I still stop”. Unknown is dotted, failed is broken.</span>
          </header>
          <div className="vcr-demo is-col" style={{ gap: 26 }}>
            <TheLine screen="delivered" s={SCENES.delivered} />
            <TheLine screen="failed" s={SCENES.failed} />
          </div>
        </section>
        <section>
          <header>
            <b>Recovery message</b>
            <span>What failed, why, what did not happen, and one spoken way forward. Never a bare error code.</span>
          </header>
          <div className="vcr-recover">
            <b>Sam didn’t get it.</b>
            <span>His mail service turned the 28 MB letter away. Nothing was delivered or filed. Say “send a link instead”.</span>
          </div>
        </section>
        <section>
          <header>
            <b>Brief item</b>
            <span>One decision per row, each with the words that start it. Things that can wait stay on one quiet line.</span>
          </header>
          <div style={{ zoom: 0.8 }}>
            <Decisions />
          </div>
        </section>
      </div>
    </Board>
  );
}

/* ---------- 03 identity mark (compact) ---------- */
export { R5Identity as Identity } from "../voice-design-exploration/Round5";

/* ---------- 03 What changes between the two directions ---------- */
const DIFF: [string, string, string, string][] = [
  ["Ground", "Night #0E0E0D, one open stage", "Warm morning paper #F6F1EA with white sheets", "A warm dark room #0C0806, with a dark card beside the words"],
  ["“Your yes” colour", "Vermilion #FF5C39, nowhere else", "Rose #C0266D, on the one main command", "Amber #FF9F45, only on the one main command"],
  ["What VOICE says", "Atkinson Hyperlegible Next SemiBold 80, one sentence", "Hanken Grotesk, one sentence under the tide", "Instrument Sans 60–80, a subtitle in the left column"],
  ["Voice object", "The Living Thread: one fine line", "The Tide: four strands of light that swell, braid and join into one band", "The Ember: a halo that ripples, turns and seals"],
  ["Approval", "A bone paper letter and a hand-drawn signature line", "A white sheet you could pick up; version 1 fanned behind version 2", "The letter on a dark card beside what VOICE is saying"],
  ["Progress", "Stations on the line; dot-matrix countdown", "The same stations, with the tide in the bottom bar", "The same stations; the ring around the ember drains during the stop window"],
  ["When it suits", "Night and a dim room: warm dark, low glare", "Daytime, with family or carers in the room", "Evenings: the warmest, most human of the three"],
];

export function Differences(p: P) {
  return (
    <Board {...p} n="02 — Shared rules, three skins" title="Everything Brent relies on is shared. Only the personality changes." lede="All three directions are built from the same eight components and the same scene content. This is what differs, and nothing else does.">
      <table className="vcr-diff is-three">
        <thead>
          <tr>
            <th />
            <th>Signature · recommended</th>
            <th>Daylight</th>
            <th>Ember</th>
          </tr>
        </thead>
        <tbody>
          {DIFF.map(([k, a, b, c]) => (
            <tr key={k}>
              <th>{k}</th>
              <td>{a}</td>
              <td>{b}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="vcr-rules">
        <div>
          <b>Never different</b>
          <span>Who it goes to, the exact words, the attachment, where it is filed, and what “Send it”, “Change” and “Cancel” do.</span>
        </div>
        <div>
          <b>Always voice-only</b>
          <span>Every action in every direction can be spoken. Nothing needs a tap, typing or a precise gesture. Anyone can say “stop” to hold an action; only Brent can resume or approve.</span>
        </div>
        <div>
          <b>Always honest</b>
          <span>A yes belongs to one version. Sent, delivered and opened stay separate. Two AIs agreeing is never shown as verified.</span>
        </div>
      </div>
    </Board>
  );
}

/* ---------- 04 / 05 The six core deliverables, in each direction ---------- */
function Screen({ screen, look, className, style }: P & { screen: R4Screen; look: Look }) {
  return (
    <div className={className} style={style}>
      <Signature screen={screen} look={look} />
    </div>
  );
}
export function A1Listening(p: P) { return <Screen {...p} screen="listening" look="signature" />; }
export function A2Approval(p: P) { return <Screen {...p} screen="yourTurn" look="signature" />; }
export function A3Morning(p: P) { return <Screen {...p} screen="morning" look="signature" />; }
export function A4Progress(p: P) { return <Screen {...p} screen="delivered" look="signature" />; }
export function A5CrossCheck(p: P) { return <Screen {...p} screen="crossCheck" look="signature" />; }
export function A0Rest(p: P) { return <Screen {...p} screen="rest" look="signature" />; }
function Look4({ screen, dir, className, style }: P & { screen: R4Screen; dir: "day" | "emb" }) {
  return <div className={className} style={style}>{dir === "day" ? <Daylight screen={screen} /> : <Ember screen={screen} />}</div>;
}
export function B0Rest(p: P) { return <Look4 {...p} screen="rest" dir="day" />; }
export function B1Listening(p: P) { return <Look4 {...p} screen="listening" dir="day" />; }
export function B2Approval(p: P) { return <Look4 {...p} screen="yourTurn" dir="day" />; }
export function B3Morning(p: P) { return <Look4 {...p} screen="morning" dir="day" />; }
export function B4Progress(p: P) { return <Look4 {...p} screen="delivered" dir="day" />; }
export function B5CrossCheck(p: P) { return <Look4 {...p} screen="crossCheck" dir="day" />; }
export function F0Rest(p: P) { return <Look4 {...p} screen="rest" dir="emb" />; }
export function F1Listening(p: P) { return <Look4 {...p} screen="listening" dir="emb" />; }
export function F2Approval(p: P) { return <Look4 {...p} screen="yourTurn" dir="emb" />; }
export function F3Morning(p: P) { return <Look4 {...p} screen="morning" dir="emb" />; }
export function F4Progress(p: P) { return <Look4 {...p} screen="delivered" dir="emb" />; }
export function F5CrossCheck(p: P) { return <Look4 {...p} screen="crossCheck" dir="emb" />; }

export function C1Clarify(p: P) { return <Screen {...p} screen="clarify" look="signature" />; }
export function C2Identity(p: P) { return <Screen {...p} screen="notSure" look="signature" />; }
export function C3Payment(p: P) { return <Screen {...p} screen="payment" look="signature" />; }
export function C4Calendar(p: P) { return <Screen {...p} screen="calendar" look="signature" />; }
export function C5Message(p: P) { return <Screen {...p} screen="message" look="signature" />; }
export function C6Access(p: P) { return <Screen {...p} screen="permissions" look="signature" />; }

export function H1Clarify(p: P) { return <Look4 {...p} screen="clarify" dir="day" />; }
export function H2Identity(p: P) { return <Look4 {...p} screen="notSure" dir="day" />; }
export function H3Payment(p: P) { return <Look4 {...p} screen="payment" dir="day" />; }
export function H4Calendar(p: P) { return <Look4 {...p} screen="calendar" dir="day" />; }
export function H5Message(p: P) { return <Look4 {...p} screen="message" dir="day" />; }
export function H6Access(p: P) { return <Look4 {...p} screen="permissions" dir="day" />; }
export function K1Clarify(p: P) { return <Look4 {...p} screen="clarify" dir="emb" />; }
export function K2Identity(p: P) { return <Look4 {...p} screen="notSure" dir="emb" />; }
export function K3Payment(p: P) { return <Look4 {...p} screen="payment" dir="emb" />; }
export function K4Calendar(p: P) { return <Look4 {...p} screen="calendar" dir="emb" />; }
export function K5Message(p: P) { return <Look4 {...p} screen="message" dir="emb" />; }
export function K6Access(p: P) { return <Look4 {...p} screen="permissions" dir="emb" />; }

/* ---------- Direction intros for Daylight and Ember, matching Signature's identity board ---------- */
type Intro = { tint?: string; n: string; title: string; lede: string; ground: string; ink: string; font: string; object: (ph: "listen" | "think" | "done") => ReactNode; acts: [string, string, string]; swatches: [string, string][]; sample: string; best: string; risk: string };
const INTROS: Record<"day" | "emb", Intro> = {
  day: {
    n: "04 — Daylight · The idea", title: "Daylight. Morning light on paper.", lede: "A bright, friendly room. VOICE is an aurora: four soft strands of light that swell and overlap as Brent speaks. The letter is a sheet you could pick up.",
    ground: "#F6F1EA", ink: "#14161B", font: "\"Hanken Grotesk\", system-ui, sans-serif",
    object: (ph) => <Tide width={300} height={110} phase={ph} />, acts: ["Listening · strands swell", "Thinking · strands braid", "Done · one calm band"],
    swatches: [["#F6F1EA", "Paper"], ["#14161B", "Ink"], ["#C0266D", "Your yes"], ["#1F6FB8", "Listening"]],
    sample: "Your reply to Sam is ready.", best: "Daytime, with family or carers in the room.", risk: "Bright at night; the aurora is close to Siri’s waveform.",
  },
  emb: {
    n: "05 — Ember · The idea", title: "Ember. One warm light in a dark room.", lede: "A calm evening room. VOICE is a single glowing ember beside its words; during the stop window its ring drains, so the time left is the light itself.",
    ground: "#0C0806", ink: "#F7EEE6", tint: "#FF9F45", font: "\"Instrument Sans\", system-ui, sans-serif",
    object: (ph) => <ContourHalo size={110} rings={12} phase={ph} />, acts: ["Listening · contours ripple", "Thinking · a slow turn", "Done · pressed into a seal"],
    swatches: [["#0C0806", "Room"], ["#F7EEE6", "Ink"], ["#FF9F45", "Your yes"], ["#19100A", "Card"]],
    sample: "Your reply to Sam is ready.", best: "Evenings: the warmest, most human of the three.", risk: "The halo can read as an orb; two columns hold less text.",
  },
};
function DirIntro({ dir, ...p }: P & { dir: "day" | "emb" }) {
  const d = INTROS[dir];
  return (
    <Board {...p} n={d.n} title={d.title} lede={d.lede} className={`vcr-intro ${p.className ?? ""}`}>
      <div className="vcr-intro-stage" style={{ background: d.ground, color: d.ink }}>
        {(["listen", "think", "done"] as const).map((ph, i) => (
          <figure key={ph}>
            <div className="vcr-intro-obj" style={d.tint ? { color: d.tint } : undefined}>{d.object(ph)}</div>
            <figcaption>{d.acts[i]}</figcaption>
          </figure>
        ))}
      </div>
      <div className="vcr-intro-facts">
        <div>
          <b>Colour</b>
          <ul>
            {d.swatches.map(([c, l]) => (
              <li key={c}><i style={{ background: c }} />{l}</li>
            ))}
          </ul>
        </div>
        <div>
          <b>Type</b>
          <p style={{ fontFamily: d.font }}>{d.sample}</p>
        </div>
        <div>
          <b>Best for</b>
          <span>{d.best}</span>
          <b>Risk</b>
          <span>{d.risk}</span>
        </div>
      </div>
    </Board>
  );
}
export function DayIntro(p: P) { return <DirIntro {...p} dir="day" />; }
export function EmbIntro(p: P) { return <DirIntro {...p} dir="emb" />; }

/* ---------- 13 / 14 Failure states as full screens, in each direction ---------- */
export function D1Partial(p: P) { return <Screen {...p} screen="partial" look="signature" />; }
export function D2Network(p: P) { return <Screen {...p} screen="network" look="signature" />; }
export function D3Expired(p: P) { return <Screen {...p} screen="expired" look="signature" />; }
export function D4Duplicate(p: P) { return <Screen {...p} screen="duplicate" look="signature" />; }
export function D5Timeout(p: P) { return <Screen {...p} screen="timeout" look="signature" />; }
export function E1Partial(p: P) { return <Look4 {...p} screen="partial" dir="day" />; }
export function E2Network(p: P) { return <Look4 {...p} screen="network" dir="day" />; }
export function E3Expired(p: P) { return <Look4 {...p} screen="expired" dir="day" />; }
export function E4Duplicate(p: P) { return <Look4 {...p} screen="duplicate" dir="day" />; }
export function E5Timeout(p: P) { return <Look4 {...p} screen="timeout" dir="day" />; }
export function G1Partial(p: P) { return <Look4 {...p} screen="partial" dir="emb" />; }
export function G2Network(p: P) { return <Look4 {...p} screen="network" dir="emb" />; }
export function G3Expired(p: P) { return <Look4 {...p} screen="expired" dir="emb" />; }
export function G4Duplicate(p: P) { return <Look4 {...p} screen="duplicate" dir="emb" />; }
export function G5Timeout(p: P) { return <Look4 {...p} screen="timeout" dir="emb" />; }

/* ---------- 08 Recommendation ---------- */
const BORROW = [
  ["Keep from Signature", "One decision at a time, the paper approval, the signature line, outcome stations, the calm resting room."],
  ["Borrow from Daylight", "Its paper, as an optional daytime mode when family or carers are in the room. Nothing from Ember’s timer: VOICE shows a hold only when the mail service really holds the message."],
  ["Leave behind", "Orbs and glows, and colour as the only signal. Lying down, Brent should read words, not decode colours."],
];
export function Recommendation(p: P) {
  return (
    <Board {...p} n="06 — Recommendation" title="Build Signature. Add Daylight’s paper as a daytime mode." lede="Signature is the more distinctive, calmer and more readable foundation for an overhead screen. The differentiator isn’t the line itself; it’s that VOICE never acts on an assumption and always proves what happened.">
      <div className="vcr-pr vcr-rec">
        {BORROW.map(([t, d]) => (
          <div key={t}>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        ))}
      </div>
      <div className="vcr-next">
        <b>Next step</b>
        <p>Test the six voice scenarios with Brent (send, misheard word, correct one word, change of mind, someone pauses, Brent resumes) on a real overhead screen with a scripted voice prototype.</p>
        <span>The clickable journey on this canvas is a simulation: clicks stand in for his voice.</span>
      </div>
    </Board>
  );
}

/* ---------- 07 Phase 1 scope: what we build, what is simulated, what still needs proof ---------- */
const SCOPE = [
  ["Voice and read-back", "The wake word, Brent’s words on screen as he speaks, and every draft read back in full before he’s asked."],
  ["Draft and explicit approval", "One version, one spoken yes. Any change makes version 2 and needs a new yes."],
  ["Email, sent and proven", "The mail service’s hold, sent, delivered and filed, each shown with the service that confirmed it."],
  ["Morning brief and status", "Decisions that need him, what’s coming up, what’s prepared but not sent."],
  ["iPhone and Apple Watch", "The same decision away from the ceiling. Payments need the bank’s identity check (Face ID on the stand); the Watch never pays alone."],
  ["Failure and permissions", "Partly done, lost connection, expired access, duplicate requests and service timeouts, each with one spoken way forward."],
];
const PROOF = [
  ["Designed", "All six, on this canvas, in Signature."],
  ["Simulated", "The playable flow: clicks stand in for Brent’s voice. No real accounts, speech recognition or service confirmations."],
  ["To build and validate", "Speech accuracy in Brent’s room, readability from his bed, Gmail and bank integrations, and VoiceOver. Open decision: an identity check the bank accepts that Brent can complete without his hands. Until then, payments aren’t voice-only."],
];
export function Scope(p: P) {
  return (
    <Board {...p} n="07 — Phase 1 scope" title="What we propose to build first." lede="Six capabilities, all in Signature. This canvas shows them designed and simulated; nothing here should be read as already working.">
      <div className="vcr-pr vcr-rec vcr-scope">
        {SCOPE.map(([t, d]) => (
          <div key={t}>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        ))}
      </div>
      <div className="vcr-pr vcr-rec vcr-proof">
        {PROOF.map(([t, d]) => (
          <div key={t}>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </Board>
  );
}

/* ---------- 10 The whole chief of staff ---------- */
export function C1Captions(p: P) { return <Screen {...p} screen="captions" look="signature" />; }
export function C2Background(p: P) { return <Screen {...p} screen="background" look="signature" />; }
export function C3Evidence(p: P) { return <Screen {...p} screen="evidence" look="signature" />; }
export function C4Notice(p: P) { return <Screen {...p} screen="notice" look="signature" />; }
export function C5Message(p: P) { return <Screen {...p} screen="message" look="signature" />; }
export function C6Document(p: P) { return <Screen {...p} screen="document" look="signature" />; }
export function C7Calendar(p: P) { return <Screen {...p} screen="calendar" look="signature" />; }
export function C8Permissions(p: P) { return <Screen {...p} screen="permissions" look="signature" />; }
export function C9Recall(p: P) { return <Screen {...p} screen="recall" look="signature" />; }

const VOICE_ONLY: [R4Screen, string, string][] = [
  ["rest", "1 · Wake", "Brent: “VOICE.”"],
  ["listening", "2 · Instruct", "“Reply to Sam. Tuesday works…”"],
  ["clarify", "3 · Clarify", "VOICE: “Tuesday at 10, or the afternoon?” Brent: “At 10.”"],
  ["readback", "4 · Read back", "Recipient, words, attachment and folder, read in full"],
  ["yourTurn", "5 · Approve", "Brent: “Send it.”"],
  ["delivered", "6 · Confirm", "“Sent, delivered and filed. I’ll tell you when Sam replies.”"],
];
const VOICE_CMDS: [string, string][] = [
  ["“Repeat that.”", "Reads the last thing again, word for word."],
  ["“Read the attachment name.”", "“Signed letter to the board, 2 pages, signed Dec 14.”"],
  ["“Change the recipient.”", "Makes version 2; the old yes no longer counts."],
  ["“What have you changed?”", "Names each change since version 1."],
  ["“Go back.”", "Returns to the last step; nothing is sent."],
  ["“Cancel.”", "Drops the task and keeps the draft."],
];
export function VoiceOnly(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="10 — Signature · One task, voice only" title="From “VOICE” to “filed”, without a touch." lede="The whole reply to Sam, spoken end to end. No step needs a tap, typing, a precise gesture or a look at the screen: every question is spoken, every answer is spoken, and the screen only repeats it as text.">
      <div className="vcr-flow-steps vcr-seq">
        {VOICE_ONLY.map(([k, label, said], i) => (
          <div key={k} className="vcr-flow-step">
            {i ? <i className="vcr-arrow" aria-hidden="true">→</i> : null}
            <figure className="vcr-cmp-shot">
              <Thumb scale={0.2}>
                <Signature screen={k} />
              </Thumb>
              <figcaption><b>{label}</b><span>{said}</span></figcaption>
            </figure>
          </div>
        ))}
      </div>
      <h3 className="vcr-sub">Spoken at any step</h3>
      <div className="vcr-pr vcr-rec vcr-cmds">
        {VOICE_CMDS.map(([t, d]) => (
          <div key={t}>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </Board>
  );
}

export function Journey({ className, style }: P) {
  return (
    <div className={className} style={style}>
      <CoreJourney />
    </div>
  );
}

/* ---------- 6 · iPhone and Apple Watch approval, per direction ---------- */
function DeviceBoard({ look, n, finish, className, ...p }: P & { look: Look | "auto" | "ios"; n: string; finish?: string }) {
  const voice = finish === "vcr-acc-sig" ? "sig" : finish === "vcr-acc-day" ? "day" : finish === "vcr-acc-emb" ? "emb" : undefined;
  return (
    <Board {...p} className={`${finish ?? ""} ${className ?? ""}`} wide="is-wide" n={n} title="The same approval on iPhone and Apple Watch." lede="For when Brent is away from the ceiling. Nothing sends without his yes.">
      <h3 className="vcr-dev-h">iPhone · the reply to Sam, start to finish</h3>
      <div className="vcr-dev vcr-dev-row">
        <figure>
          <R5Phone screen="lock" scale={0.6} look="ios" />
          <figcaption className="vcr-cap"><b>1 · A quiet notice</b><span>He says “read it” to hear it. No names on the lock screen.</span></figcaption>
        </figure>
        {voice ? (
          <figure>
            <R5Phone screen="vListen" scale={0.6} look="ios" voice={voice} />
            <figcaption className="vcr-cap"><b>2 · Listening</b><span>His words appear as he speaks.</span></figcaption>
          </figure>
        ) : null}
        <figure>
          <R5Phone screen="approve" scale={0.6} look="ios" voice={voice} />
          <figcaption className="vcr-cap"><b>3 · Ready for his yes</b><span>Read back in full, then Brent says “send it”.</span></figcaption>
        </figure>
        {voice ? (
          <>
            <figure>
              <R5Phone screen="vSend" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>4 · Sending</b><span>Not sent yet. Anyone can say “stop” to hold it; only Brent resumes.</span></figcaption>
            </figure>
            <figure>
              <R5Phone screen="vDone" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>5 · Confirmed</b><span>Accepted, filed, and what email can’t tell.</span></figcaption>
            </figure>
          </>
        ) : null}
      </div>
      {voice ? (
        <>
          <h3 className="vcr-dev-h">iPhone · the payment to Kestrel, a second request</h3>
          <div className="vcr-dev vcr-dev-row">
            <figure>
              <R5Phone screen="pApprove" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>1 · Read back in full</b><span>Payee, invoice, account and date, then “pay it”.</span></figcaption>
            </figure>
            <figure>
              <R5Phone screen="pAuth" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>2 · The bank’s identity check</b><span>Face ID on the stand, no hands. Open with the client: an accessible alternative if the bank won’t accept it.</span></figcaption>
            </figure>
            <figure>
              <R5Phone screen="pSend" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>3 · Paying</b><span>Not paid yet. Anyone can say “stop” to hold it.</span></figcaption>
            </figure>
            <figure>
              <R5Phone screen="pDone" scale={0.6} look="ios" voice={voice} />
              <figcaption className="vcr-cap"><b>4 · Paid</b><span>What the bank accepted, and where the receipt is filed.</span></figcaption>
            </figure>
          </div>
        </>
      ) : null}
      <div className="vcr-dev-bottom">
        <div>
      <h3 className="vcr-dev-h">Apple Watch · one decision at a time</h3>
        <div className="vcr-dev vcr-dev-row is-watch">
          <figure>
            <R5Watch screen="approve" scale={1.0} look="ios" voice={voice} />
            <figcaption className="vcr-cap"><b>Send to Sam</b><span>The same reply as on iPhone, read back, then his yes.</span></figcaption>
          </figure>
          <figure>
            <R5Watch screen="wasThatYou" scale={1.0} look="ios" voice={voice} />
            <figcaption className="vcr-cap"><b>Pay Kestrel</b><span>The same payment as on iPhone. Read back in full, then the bank’s identity check on the iPhone stand. The Watch never pays alone.</span></figcaption>
          </figure>
        </div>
        </div>
      <div className="vcr-rules is-stack">
          <div>
            <b>Voice only</b>
            <span>Nothing to tap. Every action is spoken.</span>
          </div>
          <div>
            <b>Built to spec</b>
            <span>iPhone 16 Pro and Watch Series 10, 46 mm. Targets 44 pt+, text 7:1 contrast.</span>
          </div>
          <div>
            <b>Same rules</b>
            <span>iOS and watchOS around it; the VOICE app, its icon and its Watch app in this direction’s theme.</span>
          </div>
      </div>
      </div>
    </Board>
  );
}
export function A6Devices(p: P) { return <DeviceBoard {...p} look="ios" finish="vcr-acc-sig" n="03 — Signature · 6 · iPhone and Apple Watch" />; }
export function B6Devices(p: P) { return <DeviceBoard {...p} look="ios" finish="vcr-acc-day" n="04 — Daylight · 6 · iPhone and Apple Watch" />; }
export function F6Devices(p: P) { return <DeviceBoard {...p} look="ios" finish="vcr-acc-emb" n="05 — Ember · 6 · iPhone and Apple Watch" />; }

/* ---------- 06 Essential states, as a compact flow ---------- */
const FLOWS: { t: string; d: string; steps: [R4Screen, string][]; alt?: boolean }[] = [
  { t: "Change, then a new yes", d: "Brent says “change the time to 11”. VOICE changes only that, shows version 2, and asks again. The old yes no longer counts.", steps: [["yourTurn", "Approval, version 1"], ["changing", "“Change the time to 11”"], ["changed", "Version 2 needs a new yes"]] },
  { t: "Not a yes", d: "Anything that isn’t a clear yes keeps the draft exactly as it was and says nothing was sent.", steps: [["yourTurn", "Approval"], ["notAYes", "“Maybe later”: nothing sent, draft kept"]] },
  { t: "Anyone can pause; only Brent resumes", d: "While the mail service still holds it, anyone can say “stop”. The draft and its state are kept. Once it leaves, VOICE never claims it can be unsent.", steps: [["sending", "Held: still stoppable"], ["paused", "Paused: only Brent can resume"]] },
  { t: "When it goes wrong", d: "Two different failures, told plainly: what happened, what didn’t, and one spoken way forward.", steps: [["failed", "Not delivered: file too large"], ["partial", "Delivered, but not filed"]], alt: true },
  { t: "Who is speaking?", d: "A voice VOICE recognises is not proof. Doubt pauses everything; Brent proves it’s him hands-free, then hears the exact payment.", steps: [["notSure", "Can’t confirm it’s Brent: nothing paid"], ["payment", "Proof it’s you, then the exact payment"]] },
];

export function States({ look = "signature", ...p }: P & { look?: Look }) {
  return (
    <Board {...p} wide="is-xwide" n="06 — Shared · Essential states" title="The approval lifecycle, in five short flows." lede="The same in all three directions; shown here in Signature.">
      <div className="vcr-flows">
        {FLOWS.map((f) => (
          <section key={f.t} className="vcr-flow">
            <header>
              <b>{f.t}</b>
              <span>{f.d}</span>
            </header>
            <div className="vcr-flow-steps">
              {f.steps.map(([k, label], i) => (
                <div key={k + i} className="vcr-flow-step">
                  {i ? <i className="vcr-arrow" aria-hidden="true">{f.alt ? "·" : "→"}</i> : null}
                  <figure className="vcr-cmp-shot">
                    <Thumb scale={0.3}>
                      <Signature screen={k} look={look} />
                    </Thumb>
                    <figcaption>{label}</figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Board>
  );
}

/* ---------- The Living Thread: one visual idea, a thought becoming an action ---------- */
const THREADS: [ThreadState, string, string, string][] = [
  ["rest", "Resting", "Almost still. VOICE is there, asking for nothing.", "Still · no loop"],
  ["listen", "Listening", "Follows the rhythm and pauses of Brent’s speech, not an equaliser.", "Responsive · moves only with his voice"],
  ["think", "Thinking", "Several strands of what VOICE found, resolving into one understanding.", "Resolving · 1.6 s, then still"],
  ["sign", "Approval", "The thread becomes a signature that only Brent’s yes completes.", "Settling · the folio lands, the ink waits"],
  ["done", "Completed", "The thread ties off. Each confirmed fact is a knot.", "Ties off · motion ends, the room goes quiet"],
  ["open", "Unresolved", "Left visibly unfinished. Unknown never looks complete.", "No motion · an open end, never a spinner"],
];
const SEQ: [R4Screen, string][] = [["listening", "Listening"], ["working", "Thinking"], ["yourTurn", "Approval"], ["delivered", "Completed"]];
export function LivingThread(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="09 — Signature system · The Living Thread" title="A thought becoming an action." lede="One fine line is VOICE’s understanding of Brent. It is the only thing on the ceiling that moves, and it is never an orb, a glow or a gradient. It rests, listens, resolves, waits for his signature and ties off, so Brent can read the state from across the room before reading a word.">
      <div className="vcr-threads">
        {THREADS.map(([st, t, d, m]) => (
          <div key={st} className={`vcr-thread-cell is-${st}`}>
            <div className="vcr-thread-draw">
              <Thread state={st} />
            </div>
            <b>{t}</b>
            <span>{d}</span>
            <em>{m}</em>
          </div>
        ))}
      </div>
      <h3 className="vcr-sub">The same thread through one task</h3>
      <div className="vcr-flow-steps vcr-seq">
        {SEQ.map(([k, label], i) => (
          <div key={k} className="vcr-flow-step">
            {i ? <i className="vcr-arrow" aria-hidden="true">→</i> : null}
            <figure className="vcr-cmp-shot">
              <Thumb scale={0.3}>
                <Signature screen={k} />
              </Thumb>
              <figcaption>{label}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </Board>
  );
}

/* ---------- Two directions, two ways of hearing Brent ---------- */
import { VoiceConcepts } from "../voice-design-exploration/Concepts";
export function VoicePair(p: P) {
  return <VoiceConcepts {...p} only={["sig", "day", "emb"]} className={`vcr-trio ${p.className ?? ""}`} n="02 — How each direction hears Brent" title="Signature listens in silk, Daylight in a tide, Ember in a glow." />;
}

/* ---------- Presence: the thread says what VOICE is doing, the words say it exactly ---------- */
const PRESENCE: [ThreadState, string, string][] = [
  ["rest", "Ready", "“Ready. Say ‘VOICE’ when you want me.”"],
  ["rest", "Waiting for the wake word", "“The microphone waits for the word ‘VOICE’ on this device. Nothing before it is kept or sent.”"],
  ["listen", "Listening to Brent", "“I’m listening. Take your time.” Every word appears as he says it."],
  ["think", "Working on a request", "“Writing to Sam Whitfield, about 5 seconds. Say ‘stop’ to interrupt.”"],
  ["think", "Working in the background", "“Nothing needs you. Filing three receipts in the background.” Never “nothing running” while work runs."],
  ["open", "Unavailable", "“I can’t hear right now; the connection dropped at 9:41. Nothing has been sent. Your iPhone still works.”"],
];
export function Presence(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="06 — Shared · States of presence" title="Brent always knows whether VOICE is listening." lede="Six presence states, each with the exact words on screen. The thread shows the state from across the room; the words say precisely what the microphone is doing, so privacy is never implied.">
      <div className="vcr-threads">
        {PRESENCE.map(([st, t, d]) => (
          <div key={t} className={`vcr-thread-cell is-${st}`}>
            <div className="vcr-thread-draw">
              <Thread state={st} />
            </div>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </Board>
  );
}

/* ---------- Recovery catalogue ---------- */
const RECOVER_SCREEN: R4Screen[] = ["partial", "network", "expired", "duplicate", "timeout"];
const RECOVER: [string, string, string, string][] = [
  ["Partly done", "“Sam got it. Filing didn’t work: the folder is read-only. I’ll try once more at 9:46.”", "Sent ✓ · Delivered ✓ · Filed ✕, retry scheduled", "“File it in Inbox archive” · “Leave it”"],
  ["Network failure", "“I lost the connection before sending. Nothing left your outbox.”", "Approved ✓ · Sent ✕ · version 2 kept", "“Try again” · “Wait until it’s back”"],
  ["Access expired", "“Documents access expired yesterday, so I couldn’t attach the letter. Nothing was sent.”", "Waiting on you · no partial send", "“Renew Documents” on your iPhone · “Send without it”"],
  ["Duplicate request", "“You asked me to send this to Sam at 9:41 and it was delivered. Send it again?”", "Already delivered · second send held", "“Don’t send it again” · “Send it again”"],
  ["Service timeout", "“Sam’s mail service hasn’t answered for two minutes. It’s sent, but I can’t confirm delivery yet.”", "Sent ✓ · Delivered ? · still checking", "“Tell me when you know” · “Send a link instead”"],
];
function RecoveryBoard({ dir, n, ...p }: P & { dir: "sig" | "day" | "emb"; n: string }) {
  const mini = (k: R4Screen) => (dir === "day" ? <Daylight screen={k} /> : dir === "emb" ? <Ember screen={k} /> : <Signature screen={k} look="signature" />);
  return (
    <Board {...p} wide="is-xwide" n={n} title="Never a completed state for a job that’s only partly done." lede="Each failure says what happened, what didn’t, and one spoken way forward. A tick appears only where a service confirmed it.">
      <div className="vcr-rec5">
        {RECOVER.map(([t, , st, next], i) => (
          <section key={t}>
            <div className="vcr-rec-mini" aria-hidden="true">
              <div style={{ zoom: 0.258 }}>
                {mini(RECOVER_SCREEN[i])}
              </div>
            </div>
            <b>{t}</b>
            <small>{st}</small>
            <em>{next}</em>
          </section>
        ))}
      </div>
    </Board>
  );
}

export function Recovery(p: P) { return <RecoveryBoard {...p} dir="sig" n="03 — Signature · When things go wrong" />; }
export function RecoveryDay(p: P) { return <RecoveryBoard {...p} dir="day" n="04 — Daylight · When things go wrong" />; }
export function RecoveryEmb(p: P) { return <RecoveryBoard {...p} dir="emb" n="05 — Ember · When things go wrong" />; }

/* ---------- Voice-only test script and accessibility sheet ---------- */
const SCRIPT: [string, string, string][] = [
  ["1 · Correct instruction", "Brent: “Reply to Sam. Tuesday works. Send him the signed letter and file it.”", "VOICE writes, reads it back, asks: “Your reply to Sam is ready. Say ‘send it’.”"],
  ["2 · A word misheard", "VOICE: “I heard ‘Thursday’. Did you mean Tuesday?”", "Nothing is written until the day is clear."],
  ["3 · Correct only that word", "Brent: “Tuesday.”", "Only the day changes; the rest of the request stays as he said it."],
  ["4 · Change of mind after review", "Brent: “Change the time to 11.”", "Version 2. “The old yes no longer counts. Say ‘send it’ for version 2.”"],
  ["5 · Someone nearby pauses", "Visitor: “Stop.”", "“Paused. Nothing was sent. Only Brent can resume.”"],
  ["6 · Brent resumes and confirms", "Brent: “Send it.”", "Held in the mail service’s undo window, then sent, delivered and filed, each confirmed."],
];
const A11Y: [string, string, string][] = [
  ["Voice-only approval", "Every approval has a spoken word; no screen needs a touch", "Designed"],
  ["Misheard recipient or date", "VOICE asks about the one word; Brent corrects only it", "Designed"],
  ["Interruption", "“Stop” halts speech at once and keeps the task", "Designed · needs a speech test"],
  ["Pause and resume", "Anyone can pause; only Brent resumes, approves or cancels", "Designed"],
  ["Change of mind", "“Cancel” keeps the draft; nothing is lost", "Designed"],
  ["No speech recognition", "Text equivalent on screen, iPhone and Watch, same task and state", "Designed · needs a device test"],
  ["Hearing", "Everything VOICE says is also shown as text", "Designed"],
  ["Colour and sound", "Every status has a word and a shape, not just colour or tone", "Designed"],
  ["Overhead readability", "18px minimum, 80px statements, high contrast", "Needs a test at Brent’s bed"],
  ["Long responses", "“Pause”, “repeat” and “go on” work during any read-back", "Designed · needs a speech test"],
];
export function VoiceTests(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="08 — Voice-only test script" title="Six spoken scenarios, and the sheet we’ll test them against." lede="The clickable journey is a simulation: clicks stand in for Brent’s voice and it does not test speech recognition. This script is what a recorded walkthrough and the first test with Brent will run. Anything marked ‘needs a test’ has not yet been validated.">
      <div className="vcr-script">
        {SCRIPT.map(([t, a, b]) => (
          <section key={t}>
            <b>{t}</b>
            <p>{a}</p>
            <span>{b}</span>
          </section>
        ))}
      </div>
      <table className="vcr-a11y">
        <thead>
          <tr><th>Test</th><th>How the design meets it</th><th>Status</th></tr>
        </thead>
        <tbody>
          {A11Y.map(([t, h, s]) => (
            <tr key={t}>
              <th>{t}</th>
              <td>{h}</td>
              <td className={s === "Designed" ? "is-ok" : "is-todo"}>{s}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Board>
  );
}

/* ---------- 02 Alternatives we considered ---------- */
const ALTS: { name: string; round: string; shot: ReactNode; kept: string; lost: string }[] = [
  { name: "Read-back", round: "Round 1", shot: <Ceiling screen="yourTurn" />, kept: "Line-by-line read-back, now in Signature.", lost: "Dark and line-led like Signature, so it isn’t a real second choice." },
  { name: "Runbook", round: "Round 2", shot: <CeilingB screen="yourTurn" />, kept: "Honest stops per task, now the outcome stations in every direction.", lost: "A numbered checklist is too much to read lying down." },
  { name: "Envoy", round: "Round 3", shot: <CeilingC screen="yourTurn" />, kept: "Approval as a seal, now Signature’s signature line.", lost: "Its dot horizon is weaker than the thread as a voice object." },
  { name: "Console", round: "Round 5", shot: <Signature screen="listening" look="console" />, kept: "A calm daylight ledger and a five-part progress bar, now in Daylight’s day mode and the shared stations.", lost: "It drifts toward a productivity dashboard. Lying down, more status labels means more to process." },
];
export function Alternatives(p: P) {
  return (
    <Board {...p} wide="is-xwide" n="02 — Alternatives we considered" title="Four other directions. Their best ideas live on in these three." lede="Every round was built in full before this recommendation. Nothing was discarded without keeping what worked; the full rounds are in the exploration file.">
      <div className="vcr-alts">
        {ALTS.map((a) => (
          <figure key={a.name}>
            <Thumb scale={0.32}>{a.shot}</Thumb>
            <figcaption>
              <span>{a.round}</span>
              <b>{a.name}</b>
              <p><em>Kept</em>{a.kept}</p>
              <p><em>Not chosen</em>{a.lost}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Board>
  );
}
