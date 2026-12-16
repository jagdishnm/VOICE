import type { CSSProperties } from "react";
import { SCENES } from "../../../../src/voice/r4/scenes";
import { Signature, TheLine, VoiceMark, Wordmark } from "../../../../src/voice/r5/Signature";

type P = { className?: string; style?: CSSProperties };

// Round 5 · Signature. A brand pass after studying the category on Mobbin: VOICE is a line, not an orb.

const SEEN: { app: string; what: string; verdict: "take" | "avoid"; lesson: string }[] = [
  { app: "Claude · voice mode", what: "Near-black, two words, a low light at the foot of the screen. Nothing else.", verdict: "take", lesson: "Take: restraint. One sentence at a time." },
  { app: "Perplexity · voice", what: "One fine particle sphere on white and a single prompt. The object is the brand.", verdict: "take", lesson: "Take: one object only VOICE owns." },
  { app: "Google Search Live", what: "A thin warm horizon glowing across the lower third while it listens.", verdict: "take", lesson: "Take: a horizon. It became the Line." },
  { app: "Town", what: "An editorial serif that sounds like a person, set very large, on plain paper.", verdict: "take", lesson: "Take: a voice in type, set large. We do it in sans, with no serif." },
  { app: "Gemini · Meta AI · SchoolAI", what: "An iridescent violet-blue orb, soft gradient glow, centred greeting.", verdict: "avoid", lesson: "Avoid: the category default. Round 4 used it too." },
  { app: "ElevenLabs · Roku · Vapi", what: "Conic swirls, neon rings and tinted tiles to say “AI is here”.", verdict: "avoid", lesson: "Avoid: effects standing in for meaning." },
  { app: "Microsoft Copilot · Pi", what: "A sky photograph; green rolling hills. Warm, but the picture carries no status.", verdict: "avoid", lesson: "Avoid: scenery Brent can’t read from the bed." },
  { app: "Grok · Cohere", what: "Monochrome type, generous space, one restrained accent colour.", verdict: "take", lesson: "Take: one colour that means one thing." },
];

export function R5Landscape({ className, style }: P) {
  return (
    <div className={`r5b ${className ?? ""}`} style={style}>
      <h1 className="r5b-h">Every assistant is an orb. VOICE should be a line.</h1>
      <p className="r5b-lede">
        Twelve voice and assistant products on Mobbin, studied for brand rather than layout. The premium ones are nearly empty and own a single object. The rest reach for the same glowing violet ball.
      </p>
      <div className="r5b-grid">
        {SEEN.map((s) => (
          <div className="r5b-cell" key={s.app}>
            <b>{s.app}</b>
            <p>{s.what}</p>
            <em className={s.verdict === "take" ? "is-take" : "is-avoid"}>{s.lesson}</em>
          </div>
        ))}
      </div>
      <div className="r5b-own">
        <div>
          <b>A line, not an orb</b>
          <span>One horizontal line across the ceiling carries every state: Brent’s voice, the work, the stops, the signature.</span>
        </div>
        <div>
          <b>A voice in type</b>
          <span>One typeface, Atkinson Hyperlegible Next, made for low vision. VOICE speaks in SemiBold; Brent’s words are Regular and quoted. No serif anywhere; the letter is set on paper in the same face.</span>
        </div>
        <div>
          <b>One colour, one meaning</b>
          <span>Night, bone and stone. Vermilion appears only when something is waiting for Brent’s yes, so it can never be ignored.</span>
        </div>
      </div>
    </div>
  );
}

const SW = [
  { c: "#0e0e0d", n: "Night", u: "The ceiling. Never pure black." },
  { c: "#f2eee6", n: "Bone", u: "Words, paper, done." },
  { c: "#a39e94", n: "Stone", u: "Second voice, meta." },
  { c: "#ff5c39", n: "Vermilion", u: "Your yes. Nowhere else." },
  { c: "#f2555a", n: "Alarm", u: "Failed, with a broken line." },
];

export function R5Identity({ className, style }: P) {
  return (
    <div className={`r5b ${className ?? ""}`} style={style}>
      <div className="r5b-id">
        <div className="r5b-lock">
          <div>
            <Wordmark size={132} tick="#ff5c39" />
            <p className="r5b-tag">Nothing leaves without your yes.</p>
            <div className="r5b-tiles">
              <span className="r5b-tile" style={{ background: "#f2eee6", color: "#0e0e0d" }}>
                <VoiceMark size={64} tick="#ff5c39" />
              </span>
              <span className="r5b-tile" style={{ background: "#1f1e1b", color: "#f2eee6", boxShadow: "inset 0 0 0 1px rgba(242,238,230,.14)" }}>
                <VoiceMark size={64} />
              </span>
              <span className="r5b-tile" style={{ background: "#ff5c39", color: "#1a0a04" }}>
                <VoiceMark size={64} />
              </span>
            </div>
          </div>
          <div className="r5b-states">
            <div className="r5b-state">
              <TheLine screen="rest" s={SCENES.rest} />
              <b>Resting</b>
              <span>A hairline and a quiet point. VOICE is here.</span>
            </div>
            <div className="r5b-state">
              <TheLine screen="listening" s={SCENES.listening} />
              <b>Listening</b>
              <span>The line carries Brent’s own voice.</span>
            </div>
            <div className="r5b-state">
              <TheLine screen="readback" s={SCENES.readback} />
              <b>Reading back</b>
              <span>The line fills as each sentence is read.</span>
            </div>
            <div className="r5b-state">
              <TheLine screen="yourTurn" s={SCENES.yourTurn} />
              <b>Your turn</b>
              <span>A vermilion signature line. Saying yes signs it.</span>
            </div>
            <div className="r5b-state">
              <TheLine screen="notAYes" s={SCENES.notAYes} />
              <b>Unsigned</b>
              <span>Dashed: kept as a draft, nothing sent.</span>
            </div>
            <div className="r5b-state">
              <TheLine screen="notSure" s={SCENES.notSure} />
              <b>In doubt</b>
              <span>Broken in red: another voice said yes.</span>
            </div>
          </div>
        </div>
        <div className="r5b-side">
          <div className="r5b-sw">
            {SW.map((s) => (
              <div key={s.n}>
                <i style={{ background: s.c }} />
                <b>{s.n}</b>
                <span>{s.u}</span>
              </div>
            ))}
          </div>
          <div className="r5b-type">
            <p className="is-display">
              <small>Atkinson Next SemiBold · what VOICE says</small>
              Your reply to Sam is ready.
            </p>
            <p className="is-ui">
              <small>Atkinson Hyperlegible Next · what Brent reads</small>
              Invoice 2291, £2,400, to the same bank details as the last three payments.
            </p>
          </div>
          <div className="r5b-rules">
            <span><b>One sentence at a time.</b> VOICE’s words are the largest thing in the room, and they are always written in the caption too.</span>
            <span><b>Shape before colour.</b> Every state on the line reads by form: point, wave, fill, signature, dashes, break.</span>
            <span><b>No glow, no orb, no gradient.</b> Light comes from the paper and the words.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function R5Rest({ className, style }: P) { return <div className={className} style={style}><Signature screen="rest" /></div>; }
export function R5Listening({ className, style }: P) { return <div className={className} style={style}><Signature screen="listening" /></div>; }
export function R5Working({ className, style }: P) { return <div className={className} style={style}><Signature screen="working" /></div>; }
export function R5Readback({ className, style }: P) { return <div className={className} style={style}><Signature screen="readback" /></div>; }
export function R5YourTurn({ className, style }: P) { return <div className={className} style={style}><Signature screen="yourTurn" /></div>; }
export function R5Changing({ className, style }: P) { return <div className={className} style={style}><Signature screen="changing" /></div>; }
export function R5Changed({ className, style }: P) { return <div className={className} style={style}><Signature screen="changed" /></div>; }
export function R5NotAYes({ className, style }: P) { return <div className={className} style={style}><Signature screen="notAYes" /></div>; }
export function R5NotSure({ className, style }: P) { return <div className={className} style={style}><Signature screen="notSure" /></div>; }
export function R5Sending({ className, style }: P) { return <div className={className} style={style}><Signature screen="sending" /></div>; }
export function R5Delivered({ className, style }: P) { return <div className={className} style={style}><Signature screen="delivered" /></div>; }
export function R5Failed({ className, style }: P) { return <div className={className} style={style}><Signature screen="failed" /></div>; }
export function R5Morning({ className, style }: P) { return <div className={className} style={style}><Signature screen="morning" /></div>; }
export function R5CrossCheck({ className, style }: P) { return <div className={className} style={style}><Signature screen="crossCheck" /></div>; }
export function R5Payment({ className, style }: P) { return <div className={className} style={style}><Signature screen="payment" /></div>; }
export function R5Away({ className, style }: P) { return <div className={className} style={style}><Signature screen="away" /></div>; }
