import { SCENES, SceneObject, Commands, type R4Screen, type Scene, type Step } from "../r4/scenes";
import { MORNING, SAM } from "../data";
import { R5Away, R5Watch } from "./Devices";
import { DotField, phaseOf } from "../VoiceForms";
import "./r5.css";
import "./console.css";

/* ---------------------------------------------------------------------------------------------
   Round 5 · Signature. The brand: VOICE is a line, not an orb.
   One horizontal line runs across Brent's ceiling. It rests as a hairline, carries his voice while
   he speaks, gains stations as work happens, and turns vermilion when it is waiting to be signed.
   Vermilion means one thing only: Brent's yes. Everything else is night, bone and stone.
---------------------------------------------------------------------------------------------- */

/** The mark: a signature line that ends in a tick. "Nothing leaves without your yes." */
export function VoiceMark({ size = 40, tick }: { size?: number; tick?: string }) {
  return (
    <svg className="r5-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M5 31 H27" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M27 31 L33 37 L44 15" fill="none" style={{ stroke: tick ?? "currentColor" }} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ size = 28, tick }: { size?: number; tick?: string }) {
  return (
    <span className="r5-wordmark" style={{ fontSize: size }}>
      <VoiceMark size={Math.round(size * 1.25)} tick={tick} />
      voice
    </span>
  );
}

/* ---------- The Line ---------- */
type LineSpec =
  | { kind: "rest"; label: string }
  | { kind: "voice"; label: string }
  | { kind: "stations"; steps: Step[] }
  | { kind: "sign"; label: string; style: "turn" | "draft" | "doubt" }
  | { kind: "progress"; at: number; of: number; label: string }
  | { kind: "solid"; label: string }
  | { kind: "thread"; state: ThreadState; label: string };

const LINE: Record<R4Screen, LineSpec> = {
  rest: { kind: "thread", state: "rest", label: "Resting" },
  listening: { kind: "thread", state: "listen", label: "Still hearing you" },
  working: { kind: "thread", state: "think", label: "Three sources, one reply" },
  readback: { kind: "progress", at: 2, of: 4, label: "Line 2 of 4" },
  yourTurn: { kind: "sign", style: "turn", label: "Your yes signs it." },
  changing: { kind: "thread", state: "think", label: "Only the time changes" },
  changed: { kind: "sign", style: "turn", label: "Version 2 needs a new yes" },
  notAYes: { kind: "sign", style: "draft", label: "Unsigned. Kept as a draft" },
  notSure: { kind: "sign", style: "doubt", label: "Not signed. Can’t confirm it’s you" },
  sending: { kind: "stations", steps: [] },
  delivered: { kind: "stations", steps: [] },
  failed: { kind: "stations", steps: [] },
  morning: { kind: "thread", state: "rest", label: "Two decisions waiting" },
  crossCheck: { kind: "thread", state: "open", label: "Open: notice, sales tax, Schedule 2" },
  payment: { kind: "sign", style: "turn", label: "Recognised, checked, then your yes" },
  away: { kind: "sign", style: "turn", label: "Signs on your phone or your watch" },
  clarify: { kind: "thread", state: "listen", label: "One word unclear" },
  paused: { kind: "sign", style: "draft", label: "Paused. Not signed" },
  partial: { kind: "stations", steps: [] },
  calendar: { kind: "sign", style: "turn", label: "Your yes moves it." },
  message: { kind: "sign", style: "turn", label: "Your yes sends it." },
  permissions: { kind: "thread", state: "rest", label: "Every action still needs your yes" },
  network: { kind: "stations", steps: [] },
  expired: { kind: "stations", steps: [] },
  duplicate: { kind: "stations", steps: [] },
  timeout: { kind: "stations", steps: [] },
  captions: { kind: "sign", style: "turn", label: "Your yes, by voice or switch" },
  background: { kind: "thread", state: "think", label: "Two running, one waiting on you" },
  evidence: { kind: "thread", state: "open", label: "Proof from sources, not from models" },
  notice: { kind: "thread", state: "rest", label: "Interrupts only when it matters" },
  document: { kind: "sign", style: "turn", label: "Your yes attaches it." },
  recall: { kind: "thread", state: "rest", label: "Found in your mail, Dec 14" },
};

/* ---------- The Living Thread: one fine line that is VOICE's understanding of Brent ---------- */
export type ThreadState = "rest" | "listen" | "think" | "sign" | "done" | "open";

/* Hairline bundles: many fine strands read as one silk ribbon. Many strands resolving into one is the idea. */
const BANDS: [number, number, number][] = [[30, 250, 1], [290, 540, 0.8], [590, 720, 0.55]];
/* Listening, after the reference: three layered mesh ribbons (white, blue, teal) flow across the line,
   each a bundle of hairlines that swells with Brent's phrases, the lower ones softer, like depth. */
const RIBBONS = [
  { c: "#f2eee6", y: 33, amp: 22, f: 2.3, p: 0.4, w: 16, n: 22, o: 0.5 },
  { c: "#a39e94", y: 41, amp: 18, f: 1.8, p: 2.1, w: 14, n: 20, o: 0.42 },
  { c: "#6b665d", y: 50, amp: 13, f: 2.7, p: 3.6, w: 18, n: 20, o: 0.3 },
];
/** mode: listen (swelling with speech), think (ribbons braid and converge into one line on the right),
    done (all three lie flat as one bright line). */
function meshStrands(mode: "listen" | "think" | "done") {
  return RIBBONS.flatMap((r, ri) =>
    Array.from({ length: r.n }, (_, k) => {
      const u = k / (r.n - 1) - 0.5;
      let d = "";
      for (let x = 0; x <= 1000; x += 5) {
        const t = x / 1000;
        let y: number;
        if (mode === "listen") {
          const band = BANDS.find(([a0, z]) => x > a0 && x < z);
          const g = band ? band[2] * Math.sin((Math.PI * (x - band[0])) / (band[1] - band[0])) : 0;
          const env = (0.3 + 0.7 * g) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 0.5);
          const flow = Math.sin(2 * Math.PI * r.f * t + r.p) * 0.75 + Math.sin(2 * Math.PI * r.f * 2.1 * t + r.p * 1.7) * 0.25;
          const twist = Math.sin(2 * Math.PI * 1.3 * t + r.p);
          y = r.y - r.amp * env * flow + r.w * u * twist * (0.5 + 0.5 * env);
        } else if (mode === "think") {
          const conv = Math.pow(Math.max(0, 1 - t / 0.82), 1.2); // 1 at left, 0 by 82%
          const braid = Math.sin(2 * Math.PI * 1.6 * t + ri * 2.1);
          y = 40 + ((r.y - 40) * 0.6 + 19 * braid) * conv + r.w * 0.6 * u * conv * Math.cos(2 * Math.PI * 1.6 * t + ri);
        } else {
          y = 40 + r.w * 0.12 * u + (ri - 1) * 1.2;
        }
        d += `${x ? " L" : "M"}${x} ${y.toFixed(1)}`;
      }
      return { d, o: r.o * (0.35 + 0.65 * (1 - Math.abs(u) * 1.5)) * (mode === "done" ? 0.55 : 1), c: r.c };
    }),
  );
}
const LISTEN_STRANDS = meshStrands("listen");
const THINK_MESH = meshStrands("think");
const DONE_MESH = meshStrands("done");
const THINK_BASE: [number, number, number][] = [[14, 64, 50], [40, 16, 26], [66, 28, 34]];
const THINK_STRANDS = THINK_BASE.flatMap(([a, b2, c], i) =>
  [-6, -3, 0, 3, 6].map((o) => ({
    d: `M0 40 C 120 40, 180 ${a + o}, 300 ${a + o} S 480 ${b2 + o}, 600 ${c + o * 0.5} S 760 40, 820 40`,
    o: o === 0 ? 0.85 : 0.32,
    s: i,
  })),
);
const SIGN_D = "M2 40 C 90 34, 180 44, 280 38 S 470 30, 590 38 S 790 46, 880 36 C 905 33, 918 18, 905 14 C 890 10, 884 40, 920 44 L 940 50 L 990 8";

/** The thread itself, without labels: rest, listen, think (strands resolve into one), sign, done (ties off), open (unfinished). */
export function Thread({ state }: { state: ThreadState }) {
  return (
    <span className={`r5-thread is-${state}`} aria-hidden="true">
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none">
        {state === "rest" ? <path className="t-main" d="M0 40 C 250 38.6, 500 41.4, 750 40 S 1000 40, 1000 40" /> : null}
        <defs>
          <linearGradient id="r5-mesh-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.12" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.88" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="r5-mesh-mask" maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="url(#r5-mesh-fade)" />
          </mask>
        </defs>
        {state === "listen" ? (
          <g mask="url(#r5-mesh-mask)">
            {LISTEN_STRANDS.map((st, i) => <path key={i} className="t-hair t-mesh" d={st.d} style={{ opacity: st.o, stroke: st.c }} />)}
          </g>
        ) : null}
        {state === "think" ? (
          <>
            {THINK_MESH.map((st, i) => <path key={i} className="t-hair t-mesh" d={st.d} style={{ opacity: st.o, stroke: st.c }} />)}
            <path className="t-main" d="M820 40 H1000" />
          </>
        ) : null}
        {state === "sign" ? <path className="t-main t-ink" d={SIGN_D} /> : null}
        {state === "done" ? (
          <>
            {DONE_MESH.map((st, i) => <path key={i} className="t-hair t-mesh" d={st.d} style={{ opacity: st.o, stroke: st.c }} />)}
            <path className="t-main" d="M0 40 H1000" />
          </>
        ) : null}
        {state === "open" ? (
          <>
            <path className="t-main" d="M0 40 H620" />
            <path className="t-main t-open" d="M620 40 H1000" />
          </>
        ) : null}
      </svg>
      {state === "done" ? (
        <i className="t-knot">
          <svg viewBox="0 0 20 20" width="18" height="18">
            <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </i>
      ) : state === "open" ? (
        <i className="t-loose" />
      ) : state === "rest" ? (
        <i className="t-dot" />
      ) : null}
    </span>
  );
}

const WAVE = [6, 14, 9, 22, 30, 18, 38, 26, 44, 30, 20, 34, 48, 28, 16, 36, 24, 40, 18, 12, 26, 32, 14, 22, 8, 18, 28, 12, 6, 10];

function Station({ s }: { s: Step }) {
  return (
    <li className={`is-${s.state}`}>
      <i aria-hidden="true">
        {s.state === "done" ? (
          <svg viewBox="0 0 20 20" width="18" height="18">
            <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : s.state === "fail" ? (
          <svg viewBox="0 0 20 20" width="18" height="18">
            <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        ) : s.state === "unknown" ? (
          "?"
        ) : null}
      </i>
      <b>{s.label}</b>
      {s.sub ? <span>{s.sub}</span> : null}
    </li>
  );
}

export function TheLine({ screen, s }: { screen: R4Screen; s: Scene }) {
  const spec = LINE[screen];
  if (spec.kind === "stations") {
    const steps = s.obj.kind === "steps" || s.obj.kind === "journey" ? s.obj.steps : [];
    return (
      <ol className={`r5-line r5-stations n-${steps.length}`} aria-label="Progress">
        {steps.map((st) => (
          <Station key={st.label} s={st} />
        ))}
      </ol>
    );
  }
  if (spec.kind === "voice") {
    return (
      <div className="r5-line r5-voice">
        <svg viewBox={`0 0 ${WAVE.length * 22} 56`} preserveAspectRatio="none" aria-hidden="true">
          {WAVE.map((h, i) => (
            <rect key={i} x={i * 22 + 7} y={28 - h / 2} width="8" height={h} rx="4" />
          ))}
        </svg>
        <span className="r5-rule" />
        <em>{spec.label}</em>
      </div>
    );
  }
  if (spec.kind === "sign") {
    return (
      <div className={`r5-line r5-sign is-${spec.style}`}>
        <span className="r5-x" aria-hidden="true">
          ×
        </span>
        {spec.style === "turn" ? (
          <svg className="r5-ink" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 40 C 90 34, 180 44, 280 38 S 470 30, 590 38 S 790 46, 880 36 C 905 33, 918 18, 905 14 C 890 10, 884 40, 920 44 L 940 50 L 990 8" />
          </svg>
        ) : (
          <span className="r5-rule" />
        )}
        <em>{spec.label}</em>
      </div>
    );
  }
  if (spec.kind === "thread") {
    return (
      <div className={`r5-line r5-tline is-${spec.state}`}>
        <Thread state={spec.state} />
        <em>{spec.label}</em>
      </div>
    );
  }
  if (spec.kind === "progress") {
    return (
      <div className="r5-line r5-progress">
        <span className="r5-rule">
          <span style={{ width: `${(spec.at / spec.of) * 100}%` }} />
        </span>
        <em>{spec.label}</em>
      </div>
    );
  }
  return (
    <div className={`r5-line r5-${spec.kind}`}>
      {spec.kind === "rest" ? <span className="r5-dot" aria-hidden="true" /> : null}
      <span className="r5-rule" />
      <em>{spec.label}</em>
    </div>
  );
}

/* ---------- Dot-matrix numerals: VOICE's own figures for time and the stop window ---------- */
const GLYPH: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};

export function DotDigits({ text, cell = 32, dot = 0.62, className }: { text: string; cell?: number; dot?: number; className?: string }) {
  const cols: string[][] = [];
  [...text].forEach((ch, i) => {
    const g = GLYPH[ch] ?? GLYPH["0"];
    if (i) cols.push(Array(7).fill("0"));
    for (let c = 0; c < g[0].length; c++) cols.push(g.map((row) => row[c]));
  });
  const r = (cell * dot) / 2;
  return (
    <svg className={`r5-dots ${className ?? ""}`} width={cols.length * cell} height={7 * cell} viewBox={`0 0 ${cols.length * cell} ${7 * cell}`} role="img" aria-label={text}>
      {cols.map((col, x) =>
        col.map((on, y) => <circle key={`${x}-${y}`} cx={x * cell + cell / 2} cy={y * cell + cell / 2} r={r} className={on === "1" ? "is-on" : "is-off"} />),
      )}
    </svg>
  );
}

/** Read-back, like synced lyrics: the sentence being read is the only bright line. */
function Lyrics() {
  return (
    <main className="r5-lyrics">
      <p className="is-past">{SAM.greeting}</p>
      <p className="is-now">{SAM.body}</p>
      <p className="is-next">{SAM.attachLine}</p>
      <p className="is-later">{SAM.signoff}</p>
      <p className="r5-lyrics-meta">
        To <b>{SAM.name}</b> · Attached <b>{SAM.attachment}</b> · Files to <b>{SAM.folder}</b>
      </p>
    </main>
  );
}

/* ---------- Review fixes, Signature only ---------- */
/** Payment: recognised (not proof), checked by Face ID, then Brent’s spoken yes. */
function R5Keys() {
  const tick = (
    <svg viewBox="0 0 20 20" width="100%" height="100%">
      <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div className="r4-keys r5-auth">
      <div className="r4-key is-heard">
        <i className="r4-mark is-heard" aria-hidden="true" />
        <div>
          <b>1 · Recognised · not proof</b>
          <span>A voice can be copied, so this alone never pays.</span>
        </div>
      </div>
      <div className="r4-key is-done">
        <i className="r4-mark is-done" aria-hidden="true">{tick}</i>
        <div>
          <b>2 · It’s you · checked by your device</b>
          <span>Face ID on the iPhone stand. A voice or an unlocked Watch is not proof. No tapping.</span>
        </div>
      </div>
      <div className="r4-key is-now">
        <i className="r4-mark is-now" aria-hidden="true" />
        <div>
          <b>3 · Your yes for this exact payment</b>
          <span>Say “pay it”. Change any detail and I ask again.</span>
        </div>
      </div>
      <p className="r5-auth-fallback">If neither device can check it’s you, nothing is paid.</p>
    </div>
  );
}

type Check = { k: string; what: string; src: string };
const GROUPS: { t: string; cls: "is-done" | "is-fail" | "is-unknown"; rows: Check[] }[] = [
  { t: "Verified", cls: "is-done", rows: [
    { k: "Fee", what: "$4,500 a month, unchanged", src: "Contract, clause 4.1" },
    { k: "Company", what: "Northwind Ltd, active", src: "Arizona Corporation Commission record" },
  ] },
  { t: "Models disagreed", cls: "is-fail", rows: [
    { k: "Notice", what: "Claude read 90 days, Gemini 60. The clause says 90.", src: "Contract, clause 7.2" },
  ] },
  { t: "Unknown", cls: "is-unknown", rows: [
    { k: "Sales tax", what: "Not stated anywhere I can see", src: "No file says" },
    { k: "Schedule 2", what: "Mentioned in clause 3, not attached", src: "Missing" },
  ] },
];

/** Document check: verified against a named source, where the models disagreed, and what nobody can know yet. */
function R5Compare() {
  return (
    <div className="r5-verify">
      {GROUPS.map((g) => (
        <section key={g.t} className={`r5-vgroup ${g.cls}`}>
          <h3>
            <i className={`r4-mark ${g.cls}`} aria-hidden="true">
              {g.cls === "is-done" ? (
                <svg viewBox="0 0 20 20" width="100%" height="100%">
                  <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : g.cls === "is-fail" ? "≠" : "?"}
            </i>
            {g.t}
          </h3>
          {g.rows.map((r) => (
            <div key={r.k} className="r5-vrow">
              <b>{r.k}</b>
              <span>{r.what}</span>
              <small>{r.src}</small>
            </div>
          ))}
        </section>
      ))}
      <p className="r5-verify-note">Two AIs agreeing is not proof. Only a named source counts as verified.</p>
    </div>
  );
}

/** Calendar: the change, before and after, and who else is told. */
export function R5Event() {
  return (
    <article className="r5-card">
      <header>
        <small>Calendar change</small>
        <b>Call with Dr. Patel</b>
      </header>
      <div className="r5-move">
        <span className="is-from"><small>Now</small><del>Tue, Dec 15 · 2:00 pm</del></span>
        <span aria-hidden="true">→</span>
        <span className="is-to"><small>New</small><b>Thu, Dec 17 · 3:30 pm</b></span>
      </div>
      <dl>
        <div><dt>You’re free</dt><dd>Thursday 2:00 to 5:00</dd></div>
        <div><dt>Clinic told by</dt><dd>Email to Dr. Patel’s office, after your yes</dd></div>
        <div><dt>Confirmed when</dt><dd>The clinic replies. I’ll tell you</dd></div>
      </dl>
    </article>
  );
}

/** Messages: the same approval, a different channel with different honest signals. */
export function R5Chat() {
  return (
    <article className="r5-card">
      <header>
        <small>Text message · Messages</small>
        <b>To Priya Shah</b>
      </header>
      <p className="r5-bubble is-them">Dinner on Friday? 🙂</p>
      <p className="r5-bubble is-me">Friday works. 7:30 at Luca?</p>
      <dl>
        <div><dt>Can report</dt><dd>Sent, delivered, read (if Priya allows)</dd></div>
      </dl>
    </article>
  );
}

const ACCESS: { k: string; acct: string; read: string; make: string; yes: string; st: string; warn?: boolean }[] = [
  { k: "Email", acct: "brent@ridgeline-sample.com", read: "All mail", make: "Drafts", yes: "Sending, filing", st: "Active" },
  { k: "Calendar", acct: "Same account", read: "All calendars", make: "Proposed times", yes: "Moving, accepting, declining", st: "Active" },
  { k: "Messages", acct: "iPhone, +1 480 555 0142", read: "Recent threads", make: "Drafts", yes: "Sending", st: "Active" },
  { k: "Documents", acct: "Ridgeline Drive", read: "Shared folders", make: "Summaries, copies", yes: "Sharing, signing", st: "Expires in 12 days", warn: true },
  { k: "Payments", acct: "Business checking ending 4410", read: "Balance, payees", make: "Nothing", yes: "Every payment, plus Face ID or Watch", st: "Active" },
];

/** Setup and permissions: each connected account, what VOICE can read and make, what always needs Brent, and its status. Revocable by voice. */
export function R5Access() {
  return (
    <div className="r5-accesswrap">
      <table className="r5-access">
        <thead>
          <tr><th>Service</th><th>Reads</th><th>Can make</th><th>Needs your yes</th><th>Status</th></tr>
        </thead>
        <tbody>
          {ACCESS.map((a) => (
            <tr key={a.k}>
              <th><i aria-hidden="true" />{a.k}<small>{a.acct}</small></th>
              <td>{a.read}</td>
              <td>{a.make}</td>
              <td>{a.yes}</td>
              <td className={a.warn ? "is-warn" : undefined}>{a.st}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="r5-access-note">Say “stop using Documents” to disconnect at once. When access expires I tell you a week ahead, and nothing that needs it runs until you reconnect on your iPhone.</p>
    </div>
  );
}

/* ---------- Chief-of-staff capabilities: the same paper, rows and stations, new content ---------- */

/** Text mode: the conversation as written turns, the question and its choices visible, status never only by sound. */
export function R5Captions() {
  return (
    <article className="r5-card r5-captions">
      <header><small>Conversation · written as it’s spoken</small><b>Reply to Sam</b></header>
      <ol className="r5-turns">
        <li className="is-brent"><small>Brent · 9:39</small><p>Reply to Sam. Tuesday works. Send him the signed letter and file it.</p></li>
        <li className="is-voice"><small>VOICE · 9:40</small><p>Tuesday at 10, or Tuesday afternoon?</p></li>
        <li className="is-brent"><small>Brent · 9:40</small><p>At 10.</p></li>
        <li className="is-voice is-now"><small>VOICE · 9:41 · asking now</small><p>Your reply to Sam is ready, with the signed letter. Send it?</p></li>
      </ol>
      <dl>
        <div><dt>You can answer</dt><dd>By voice, or Switch Control on the iPhone stand</dd></div>
        <div><dt>Status shown as</dt><dd>Words and shapes, never only a sound</dd></div>
      </dl>
    </article>
  );
}

const TASKS: { g: string; t: string; d: string; can: string; st: "now" | "wait" | "turn" | "done" | "fail" }[] = [
  { g: "Needs you", t: "Maria’s budget", d: "Ready for your yes · due 5 pm", can: "Say “start with Maria”", st: "turn" },
  { g: "Running", t: "Board pack summary", d: "Reading page 18 of 42", can: "Safe to stop", st: "now" },
  { g: "Waiting", t: "Countersigned letter from Sam", d: "Watching your inbox since 9:42", can: "Safe to stop", st: "wait" },
  { g: "Done", t: "Reply to Sam", d: "Sent, delivered, filed · 9:42", can: "Can’t be unsent", st: "done" },
  { g: "Didn’t work", t: "Kestrel invoice copy", d: "Documents access expired · nothing sent", can: "Say “renew Documents”", st: "fail" },
];
/** Background tasks: what is running, waiting, needs Brent, done or failed, and whether each can be safely stopped. */
export function R5Tasks() {
  return (
    <div className="r5-tasks">
      {TASKS.map((t) => (
        <div key={t.t} className={`r5-task is-${t.st}`}>
          <small>{t.g}</small>
          <b>{t.t}</b>
          <span>{t.d}</span>
          <em>{t.can}</em>
        </div>
      ))}
    </div>
  );
}

/** How this was checked: which models contributed, what each did, the sources that count, and what is still unknown. */
export function R5Provenance() {
  return (
    <article className="r5-card r5-prov">
      <header><small>Northwind contract · how this was checked</small><b>Models read it. Sources decide.</b></header>
      <div className="r5-prov-grid">
        <div><small>Read by</small><p>Claude · first reading</p><p>Gemini · second reading</p><p className="is-off">ChatGPT · unavailable, not used</p></div>
        <div><small>Proof</small><p>Contract, clauses 4.1 and 7.2</p><p>State register, entity 23104455</p></div>
        <div><small>Still unknown</small><p>Sales tax: no clause</p><p>Schedule 2: not attached</p></div>
      </div>
      <p className="r5-prov-note">When the models disagree, I read the clause itself. When there is no source, I say so.</p>
    </article>
  );
}

/** A proactive notice: what arrived, why it is allowed to interrupt, and what has not been done yet. */
export function R5Notice() {
  return (
    <article className="r5-card">
      <header><small>From Sam Whitfield · 11:51</small><b>Re: Tuesday · signed letter attached</b></header>
      <p className="r5-quote">“Signed and back to you. See you Tuesday at 10. — Sam”</p>
      <dl>
        <div><dt>Attachment</dt><dd>Signed letter to the board, countersigned.pdf · 2 pages</dd></div>
        <div><dt>Why now</dt><dd>You asked me to tell you when it arrived</dd></div>
        <div><dt>Not done yet</dt><dd>Filing · waiting for your word</dd></div>
      </dl>
    </article>
  );
}

/** Documents: the file found, its version and home, a short summary, and what happens only with Brent’s yes. */
export function R5Doc() {
  return (
    <article className="r5-card">
      <header><small>Document · Ridgeline Drive</small><b>Board pack, December · version 3</b></header>
      <ol className="r5-points">
        <li>Q4 revenue 6% over plan; margin flat.</li>
        <li>Two board seats renew in March.</li>
        <li>Northwind contract on the agenda, item 4.</li>
      </ol>
      <dl>
        <div><dt>Found in</dt><dd>01 Executive Office / Board / 2026-12</dd></div>
        <div><dt>Shared by</dt><dd>Sam Whitfield, Dec 14</dd></div>
        <div><dt>After your yes</dt><dd>Attached to your reply to Sam, as a link</dd></div>
      </dl>
    </article>
  );
}

/** Context recall: a question answered from the source itself, with where it came from and what was approved. */
export function R5Recall() {
  return (
    <article className="r5-card">
      <header><small>You asked</small><b>“What did Sam say about the contract?”</b></header>
      <p className="r5-quote">“I’d push for 90 days’ notice. 60 is what Gemini read but clause 7.2 says ninety.”</p>
      <dl>
        <div><dt>From</dt><dd>Sam’s email · Mon, Dec 14 · 4:12 pm</dd></div>
        <div><dt>You approved</dt><dd>Reply to Sam, version 1 · Tue 9:41</dd></div>
        <div><dt>Filed in</dt><dd>01 Executive Office / Correspondence</dd></div>
      </dl>
    </article>
  );
}

/* ---------- Approval Folio: approving feels like signing correspondence ---------- */
type FolioMode = "plain" | "reading" | "changed" | "draft" | "paused";
const FOLIO: Record<FolioMode, { k: string; v: string; end: string }> = {
  plain: { k: "Ready for your yes", v: "Version 1", end: "" },
  reading: { k: "Being read to you", v: "Version 1", end: "Say “stop” to change anything." },
  changed: { k: "Ready for your yes", v: "Version 2 · your earlier yes no longer applies", end: "" },
  draft: { k: "Kept as a draft · not sent", v: "Version 2", end: "Nothing was sent. Say “Send it” when you’re ready." },
  paused: { k: "Paused · waiting for Brent", v: "Version 2", end: "Only Brent can resume. Say “Send it”, “Change” or “Cancel”." },
};
export function Folio({ mode }: { mode: FolioMode }) {
  const f = FOLIO[mode];
  const v2 = mode !== "plain" && mode !== "reading";
  return (
    <div className={`r5-folio-wrap${mode === "changed" ? " has-ghost" : ""}`}>
      {mode === "changed" ? (
        <div className="r5-folio-ghost" aria-hidden="true">
          <span>Version 1 · no longer valid</span>
        </div>
      ) : null}
      <article className={`r5-folio is-${mode}`}>
        <header>
          <span className="r5-folio-k">{f.k}</span>
          <span className="r5-folio-v">{f.v}</span>
        </header>
        <h2>To {SAM.name}</h2>
        <p className="r5-folio-to">Send email · reply to Sam’s message</p>
        <div className="r5-folio-body">
          <p>{SAM.greeting}</p>
          {v2 ? (
            <p>
              {SAM.bodyChanged[0]}
              <del>{SAM.bodyChanged[1]}</del>
              <ins>{SAM.bodyChanged[2]}</ins>
              {SAM.bodyChanged[3]}
            </p>
          ) : (
            <p>{SAM.body}</p>
          )}
          <p>{SAM.attachLine}</p>
          <p>{SAM.signoff}</p>
        </div>
        <dl className="r5-folio-exec">
          <div>
            <dt>Attachment</dt>
            <dd>
              <b>
                <i className="r5-pdf" aria-hidden="true">PDF</i>Signed letter to the board.pdf
              </b>
              <small>2 pages · signed Dec 14</small>
            </dd>
          </div>
          <div>
            <dt>Filing</dt>
            <dd>
              <b>01 Executive Office</b>
              <small>Correspondence</small>
            </dd>
          </div>
        </dl>
        {f.end ? <footer>{f.end}</footer> : null}
      </article>
    </div>
  );
}

/* ---------- Convergence Map: model readings travel toward evidence; only evidence closes a thread ---------- */
type Conv = { k: string; c: string; g: string; st: "verified" | "diverge" | "open"; src: string; q: string };
const CONV: Conv[] = [
  { k: "Fee", c: "$4,500 a month", g: "$4,500 a month", st: "verified", src: "Matches · clause 4.1", q: "“a monthly fee of $4,500”" },
  { k: "Company", c: "Northwind Ltd", g: "Northwind Ltd", st: "verified", src: "Matches · state register", q: "Active, entity 23104455" },
  { k: "Notice", c: "90 days", g: "60 days", st: "diverge", src: "Conflict · clause says 90", q: "Read clause 7.2 before you sign" },
  { k: "Sales tax", c: "Both models assumed excluded", g: "Both models assumed excluded", st: "open", src: "Not found · your call", q: "No clause in the contract or files" },
  { k: "Schedule 2", c: "Not attached", g: "Not attached", st: "open", src: "Not found · ask Sam", q: "Named in clause 3, not attached" },
];
function ConvPaths({ st }: { st: Conv["st"] }) {
  return (
    <svg className={`r5-conv-svg is-${st}`} viewBox="0 0 300 60" aria-hidden="true">
      {st === "verified" ? (
        <>
          <path className="c-a" d="M0 14 C 80 14, 120 30, 170 30" />
          <path className="c-b" d="M0 46 C 80 46, 120 30, 170 30" />
          <path className="c-m" d="M170 30 H262" />
          <circle className="c-ev" cx="276" cy="30" r="12" />
          <path className="c-tick" d="M270 30.5l4 4 8-9" />
        </>
      ) : st === "diverge" ? (
        <>
          <path className="c-a" d="M0 14 C 90 14, 150 30, 262 30" />
          <path className="c-b c-off" d="M0 46 H190" />
          <path className="c-cut" d="M196 38 L188 54" />
          <circle className="c-conflict" cx="276" cy="30" r="11" />
          <path className="c-conflict-mark" d="M276 23 V31 M276 36 V37" />
        </>
      ) : (
        <>
          <path className="c-a" d="M0 14 C 80 14, 120 30, 170 30" />
          <path className="c-b" d="M0 46 C 80 46, 120 30, 170 30" />
          <path className="c-m c-open" d="M170 30 H236" />
          <circle className="c-none" cx="276" cy="30" r="11" />
        </>
      )}
    </svg>
  );
}
export function Convergence() {
  return (
    <div className="r5-conv">
      <div className="r5-conv-head">
        <span>Claude · Gemini</span>
        <span>Evidence</span>
      </div>
      {CONV.map((r) => (
        <div key={r.k} className={`r5-conv-row is-${r.st}`}>
          <div className="r5-conv-k">
            <b>{r.k}</b>
            <small>{r.c === r.g ? r.c : `${r.c} · ${r.g}`}</small>
          </div>
          <ConvPaths st={r.st} />
          <span className="r5-conv-src">
            {r.src}
            <small>{r.q}</small>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- The daily edition: needs you, coming up, already prepared ---------- */
const PREPARED = ["Board pack · summarised, five points", "Brief for board prep with Sam", "Kestrel invoice · checked against the order"];
const NEEDS_SHORT: Record<string, string> = { "Sam Whitfield": "Your reply is ready", "Maria Lopez": "Budget approval · due 5 pm today" };
function Edition() {
  return (
    <main className="r5-edition">
      <header>
        <h1 className="r5-say">Good morning, Brent.</h1>
        <p className="r5-more">Two things need you today. Otherwise a light day.</p>
      </header>
      <div className="r5-ed-cols">
        <section className="is-needs">
          <h3>Needs you</h3>
          {MORNING.decisions.map((d, i) => (
            <div key={d.name} className="r5-ed-item">
              <span className="r5-ed-n">{i + 1}</span>
              <div>
                <b>{d.name}</b>
                <span>{NEEDS_SHORT[d.name] ?? d.what}</span>
              </div>
            </div>
          ))}
        </section>
        <section>
          <h3>Coming up</h3>
          {MORNING.today.map((t, i) => (
            <div key={t.t} className={`r5-ed-item${i === 0 ? " is-next" : ""}`}>
              <span className="r5-ed-t">{t.t}</span>
              <div>
                <b>{t.what}</b>
                {i === 0 ? <span>In an hour</span> : null}
              </div>
            </div>
          ))}
        </section>
        <section className="is-prepared">
          <h3>Prepared for you</h3>
          {PREPARED.map((t) => (
            <div key={t} className="r5-ed-item">
              <i className="r5-prep-mark" aria-hidden="true" />
              <div>
                <span>{t}</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

const OVERRIDE: Partial<Record<R4Screen, Partial<Scene>>> = {
  payment: { more: "Invoice 2291, from your business checking account ending 4410, to the same bank details as the last three payments.", hint: "“Not now” keeps it for later. “Cancel” drops it." },
};

/* ---------- The look ---------- */
const STAGE: R4Screen[] = ["rest", "listening", "clarify", "working", "changing", "sending", "delivered", "failed", "partial", "network", "expired", "duplicate", "timeout"];

export function StatusMark({ done }: { done?: boolean }) {
  return (
    <i className="r5-smark" aria-hidden="true">
      {done ? (
        <svg viewBox="0 0 20 20" width="13" height="13">
          <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="#0e0e0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </i>
  );
}

export type Look = "signature" | "console";

/** The Quiet Room: three intensities. Nothing needs Brent: nearly invisible. VOICE needs him: gentle focus. A decision: full contrast. */
const QUIET: Partial<Record<R4Screen, "quiet" | "attend" | "decide">> = { rest: "quiet", permissions: "attend", delivered: "attend", duplicate: "decide", timeout: "attend" };

function SceneBody({ screen, s, look }: { screen: R4Screen; s: Scene; look: Look }) {
  if (screen === "payment") return <R5Keys />;
  if (screen === "crossCheck") return look === "signature" ? <Convergence /> : <R5Compare />;
  if (look === "signature" && s.obj.kind === "letter") return <Folio mode={s.obj.mode} />;
  if (screen === "calendar") return <R5Event />;
  if (screen === "message") return <R5Chat />;
  if (screen === "permissions") return <R5Access />;
  if (screen === "captions") return <R5Captions />;
  if (screen === "background") return <R5Tasks />;
  if (screen === "evidence") return <R5Provenance />;
  if (screen === "notice") return <R5Notice />;
  if (screen === "document") return <R5Doc />;
  if (screen === "recall") return <R5Recall />;
  if (screen === "away") return <R5Away look={look} />;
  if (screen === "notSure") return <R5Watch screen="check" scale={1.2} look={look} />;
  return <SceneObject obj={s.obj} />;
}

/* Console's own structure: the day as a spoken queue, the current task as a rail of honest stops. */
const RAIL = ["Heard", "Written", "Your yes", "Sent", "Delivered"];

export interface SignatureProps {
  screen: R4Screen;
  /** Which visual direction renders the same scene: Signature (recommended) or Console. */
  look?: Look;
  /** Prototype only: makes every command clickable, simulating Brent saying it. */
  onCommand?: (word: string) => void;
  /** Prototype only: live stop-window countdown. */
  count?: number;
}

export function Signature({ screen, look = "signature", onCommand, count }: SignatureProps) {
  const base = SCENES[screen];
  const s: Scene = { ...base, ...OVERRIDE[screen] };
  if (count !== undefined && s.obj.kind === "journey") s.obj = { ...s.obj, count };
  const con = look === "console";
  const stage = STAGE.includes(screen);
  const letter = s.obj.kind === "letter";
  const layout = screen === "readback" && !con ? "lyrics" : stage ? "stage" : letter ? "letter" : "split";
  const clock = (s.right.split("· ").pop() ?? "9:41").replace(/\s*(am|pm)\b.*$/i, "");
  // The stage already writes VOICE's words; the caption carries the next spoken line, never a repeat.
  const caption = s.obj.kind === "heard" ? s.more : (s.hint ?? (screen === "rest" ? s.more : s.status));
  const spec = LINE[screen];

  const top = (
    <header className="r5-top">
      <Wordmark size={24} />
      <span className="r5-status">
        <StatusMark done={s.tone === "done"} />
        {s.status}
      </span>
      <span className="r5-right">{s.right}</span>
    </header>
  );

  const body =
    layout === "lyrics" ? (
      <Lyrics />
    ) : screen === "morning" && !con ? (
      <Edition />
    ) : screen === "rest" ? (
      <main className="r5-stage r5-rest">
        {con ? <p className="r5c-clock">{clock}</p> : null}
        <h1 className="r5-say">{s.say}</h1>
        <ul className="r5-presence" aria-label="What VOICE is doing">
          <li><i className="is-on" aria-hidden="true" />Ready. Say “VOICE” when you want me.</li>
          <li><i aria-hidden="true" />The microphone waits for the word “VOICE” on this device. Nothing before it is kept or sent.</li>
          <li><i aria-hidden="true" />Nothing running in the background.</li>
        </ul>
      </main>
    ) : layout === "stage" ? (
      <main className="r5-stage">
        {s.obj.kind === "clarify" ? (
          <>
            <p className="r5-heard r5-heard-sm">
              “{s.obj.before}
              <mark className="r5-unsure">{s.obj.unsure}</mark>
              {s.obj.after}”
            </p>
            <h1 className="r5-say">{s.say}</h1>
            <p className="r5-more">{s.more}</p>
          </>
        ) : s.obj.kind === "heard" ? (
          <p className="r5-heard">
            “{s.obj.words}
            {s.obj.tail
              ? s.obj.tail.split(" ").map((w, i, all) => (
                  <span key={i} style={{ opacity: Math.max(0.16, 0.62 - (0.46 * i) / Math.max(1, all.length - 1)) }}>
                    {" "}
                    {w}
                  </span>
                ))
              : null}”
          </p>
        ) : (
          <h1 className="r5-say">{s.say}</h1>
        )}
        {s.obj.kind !== "heard" && s.obj.kind !== "clarify" && (s.short ?? s.more) ? <p className="r5-more">{s.short ?? s.more}</p> : null}
        {con && (screen === "listening" || screen === "clarify") ? <DotField cols={72} rows={6} width={1200} height={84} /> : null}
        {s.obj.kind === "journey" && s.obj.count !== undefined ? (
          con ? (
            <p className="r5c-count">
              <b>{s.obj.count}</b>
              <span>seconds you can still stop it</span>
            </p>
          ) : (
            <p className="r5-numcount">
              <b>{s.obj.count}</b>
              <span>seconds you can still stop it</span>
            </p>
          )
        ) : null}
      </main>
    ) : layout === "letter" ? (
      <main className="r5-paper">
        <section>
          <h1 className="r5-say">{s.say}</h1>
          {s.more ? <p className="r5-more">{s.more}</p> : null}
        </section>
        <section className="r5-sheet">
          <SceneBody screen={screen} s={s} look={look} />
        </section>
      </main>
    ) : (
      <main className="r5-split">
        <section>
          <h1 className="r5-say">{s.say}</h1>
          {s.short ?? s.more ? <p className="r5-more">{s.short ?? s.more}</p> : null}
        </section>
        <section className="r5-object">
          <SceneBody screen={screen} s={s} look={look} />
        </section>
      </main>
    );

  // Console shows the rail at the top; it keeps the line only where it carries honest stops.
  const line = !con || spec.kind === "stations" ? <TheLine screen={screen} s={s} /> : null;
  const cap = (
    <footer className="r5-cap">
      {con ? (
        <span className="r5c-wave" aria-hidden="true">
          <DotField cols={9} rows={7} width={60} height={42} phase={phaseOf(screen)} />
        </span>
      ) : null}
      <div className="r5-caption">
        <b>{s.cmds?.length ? <><i className="r5-mic" aria-hidden="true" />VOICE · listening for your answer</> : "VOICE"}</b>
        <span>{caption}</span>
      </div>
      <Commands cmds={s.cmds} onCommand={onCommand} />
    </footer>
  );

  if (!con)
    return (
      <div className={`r5 tone-${s.tone} is-${screen} at-${layout} q-${QUIET[screen] ?? (s.tone === "turn" ? "decide" : "attend")}`}>
        {top}
        {body}
        {line}
        {cap}
      </div>
    );

  return (
    <div className={`r5 r5c tone-${s.tone} is-${screen} at-${layout}`}>
      <div className="r5c-main">
        {top}
        {s.rail >= 0 ? (
          <div className="r5c-progress">
            <ol className="r5c-rail" aria-label="Task progress">
              {RAIL.map((r, i) => (
                <li key={r} className={i < s.rail ? "is-done" : i === s.rail ? (s.railFail ? "is-fail" : s.tone === "turn" ? "is-turn" : "is-now") : undefined}>
                  <i />
                  {r}
                </li>
              ))}
            </ol>
            {screen !== "rest" && screen !== "morning" && screen !== "permissions" ? (
              <p className="r5c-switch">
                <b>2 more</b> waiting · say “what’s next”
              </p>
            ) : null}
          </div>
        ) : null}
        {body}
        {line}
        {cap}
      </div>
    </div>
  );
}
