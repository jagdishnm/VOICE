import { MORNING, SAM } from "../data";
import { Phone, Watch } from "../Devices";

/**
 * Round 4 · one scene model, three looks.
 * Every scene says the same things in A (Ember), B (Console) and C (Daylight); only the drawing changes.
 * Rules kept: spoken approvals carry “Say” and quotes; anyone can stop or cancel; status never rounds up;
 * what VOICE says is always on screen as text.
 */
export type R4Screen =
  | "rest" | "listening" | "working" | "readback" | "yourTurn" | "changing" | "changed" | "notAYes"
  | "notSure" | "sending" | "delivered" | "failed" | "morning" | "crossCheck" | "payment" | "away"
  | "clarify" | "paused" | "partial" | "calendar" | "message" | "permissions";

export const R4_ORDER: R4Screen[] = ["rest", "listening", "working", "readback", "yourTurn", "changing", "changed", "notAYes", "notSure", "sending", "delivered", "failed", "morning", "crossCheck", "payment", "away", "clarify", "paused", "partial", "calendar", "message", "permissions"];

export type Tone = "idle" | "listen" | "work" | "turn" | "done" | "fail";
export type StepState = "done" | "now" | "next" | "unknown" | "fail";
export interface Step { label: string; sub?: string; state: StepState }
export interface Cmd { word: string; spoken?: boolean; primary?: boolean }
export type Obj =
  | { kind: "none" }
  | { kind: "heard"; words: string; tail?: string }
  | { kind: "steps"; steps: Step[] }
  | { kind: "letter"; mode: "plain" | "reading" | "changed" | "draft" | "paused" }
  | { kind: "clarify"; before: string; unsure: string; after: string }
  | { kind: "journey"; steps: Step[]; count?: number }
  | { kind: "decisions" }
  | { kind: "compare" }
  | { kind: "keys" }
  | { kind: "watch" }
  | { kind: "devices" };

export interface Scene {
  status: string;
  tone: Tone;
  right: string;
  /** What VOICE says, in its own words. Large on the stage, repeated as the caption. */
  say: string;
  /** The plain-language follow-up line. */
  more?: string;
  /** Who is talking in the caption. */
  who?: "VOICE" | "Brent";
  obj: Obj;
  cmds?: Cmd[];
  hint?: string;
  /** B only: which stop of the task rail is live. -1 hides the rail. */
  rail: number;
  railFail?: boolean;
}

const STOP = "Say “stop” to interrupt";
const NOW = "Tue, Dec 15 · 9:41 am MST";

export const SCENES: Record<R4Screen, Scene> = {
  rest: { status: "Nothing needs you", tone: "idle", right: NOW, say: "Nothing needs you.", more: "Say “VOICE” when you want me.", obj: { kind: "none" }, rail: -1 },
  clarify: {
    status: "Checking one word", tone: "listen", right: STOP, say: "I heard “Thursday”. Did you mean Tuesday?", more: "Sam asked about Tuesday, December 22, so I’m checking before I write anything.",
    obj: { kind: "clarify", before: "Reply to Sam. ", unsure: "Thursday", after: " works. Send him the signed letter." },
    cmds: [{ word: "Tuesday", spoken: true, primary: true }, { word: "Thursday", spoken: true }], hint: "Nothing is written until the day is clear.", rail: 0,
  },
  listening: {
    status: "Listening", tone: "listen", right: STOP, who: "Brent", say: "Reply to Sam. Tuesday works. Send him the signed letter and file it…", more: "I’m listening. Take your time.",
    obj: { kind: "heard", words: "Reply to Sam. Tuesday works. Send him the signed letter", tail: "and file it…" }, rail: 0,
  },
  working: {
    status: "Working, about 5 seconds", tone: "work", right: STOP, say: "Writing to Sam Whitfield.", more: "He asked yesterday to move your call to next week. “Tuesday” means Tuesday, December 22.",
    obj: { kind: "steps", steps: [
      { label: "Found his email", sub: "Yesterday, 4:12 pm", state: "done" },
      { label: "Found the signed letter", sub: "Drive, Northwind folder", state: "done" },
      { label: "Writing it in your words", state: "now" },
      { label: "Read it to you", state: "next" },
    ] }, rail: 1,
  },
  readback: { status: "Reading to you", tone: "work", right: STOP, say: "Tuesday works. Let’s meet at 10 in my office.", more: "Reading line 2 of 4. Say “stop” to change anything.", obj: { kind: "letter", mode: "reading" }, hint: "Say “stop” to change anything.", rail: 1 },
  yourTurn: {
    status: "Your turn", tone: "turn", right: NOW, say: "Your reply to Sam is ready.", more: "Nothing is sent until you say yes.", obj: { kind: "letter", mode: "plain" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Brent approves. Anyone can pause.", rail: 2,
  },
  changing: {
    status: "Changing only the time", tone: "work", right: STOP, say: "Changing the time. Everything else stays as it is.", more: "You said “change the meeting time to 11”.",
    obj: { kind: "steps", steps: [
      { label: "Heard you", sub: "“Change the meeting time to 11”", state: "done" },
      { label: "Found the time in your reply", state: "done" },
      { label: "Changing 10 to 11, nothing else", state: "now" },
      { label: "Read back the change", state: "next" },
    ] }, rail: 1,
  },
  changed: {
    status: "Changed. Your turn again", tone: "turn", right: NOW, say: "I changed only the time, from 10 to 11.", more: "It’s a new version, so I need your yes again.", obj: { kind: "letter", mode: "changed" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Or say it your own way.", rail: 2,
  },
  notAYes: {
    status: "Nothing sent, draft kept", tone: "idle", right: NOW, say: "“Maybe later” isn’t a yes.", more: "So I haven’t sent anything. Version 2 is kept as a draft, exactly as you left it.", obj: { kind: "letter", mode: "draft" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Ask me at noon" }, { word: "Cancel" }], hint: "Or say it your own way.", rail: 2,
  },
  paused: {
    status: "Paused by someone in the room", tone: "idle", right: NOW, say: "Paused. Nothing was sent.", more: "Someone said “stop”. Version 2 is here, unchanged, and still needs your yes. Only you can resume or send it.",
    obj: { kind: "letter", mode: "paused" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Only Brent can send. Anyone can pause again.", rail: 2,
  },
  notSure: {
    status: "Paused · can’t confirm it’s you", tone: "fail", right: "Wed, Dec 16 · 9:52 am MST", say: "I can’t confirm that this is Brent.", more: "Someone asked me to pay Kestrel $2,400. Nothing has been paid. Brent, look at the iPhone on its stand or wear your Watch, and I’ll read the payment back. If neither can check it’s you, nothing is paid.", obj: { kind: "watch" },
    cmds: [{ word: "Cancel", primary: true }], hint: "A voice I recognise isn’t proof. Nothing happens until you confirm.", rail: 2,
  },
  sending: {
    status: "Sending · you can still stop it", tone: "work", right: STOP, say: "Sending to Sam.", more: "Your mail service holds it for 30 seconds before it leaves. Say “stop” any time until then. Once it leaves, it can’t be unsent.",
    obj: { kind: "journey", count: 30, steps: [
      { label: "Approved", sub: "By Brent, 9:41", state: "done" },
      { label: "Held", sub: "Stoppable · mail service’s undo window", state: "now" },
      { label: "Sent", sub: "Can’t be unsent after this", state: "next" },
      { label: "Delivered", state: "next" },
    ] }, cmds: [{ word: "Stop", primary: true }], hint: "Nothing has left yet. Anyone can say “stop”.", rail: 3,
  },
  delivered: {
    status: "Done", tone: "done", right: NOW, say: "Sent, delivered and filed.", more: "Each step below says who confirmed it. Email can’t tell me if Sam has opened it, so I’ll tell you when he replies.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Your mail service confirmed", state: "done" },
      { label: "Delivered", sub: "Sam’s mail service accepted it", state: "done" },
      { label: "Filed", sub: "Copy in Correspondence, checked", state: "done" },
      { label: "Opened", sub: "Email doesn’t report this", state: "unknown" },
    ] }, hint: "I’ll tell you when Sam replies.", rail: 4,
  },
  failed: {
    status: "Didn’t reach Sam", tone: "fail", right: NOW, say: "Sam didn’t get it.", more: "His mail service turned the 28 MB letter away; it accepts 20 MB. Nothing was delivered or filed. I can send a view-only link instead, and nothing else changes.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "9:41", state: "done" },
      { label: "Delivered", sub: "Rejected: file too large", state: "fail" },
      { label: "Opened", sub: "Not possible", state: "next" },
    ] }, cmds: [{ word: "Send a link instead", spoken: true, primary: true }, { word: "Leave it" }], hint: "Or say it your own way.", rail: 4, railFail: true,
  },
  partial: {
    status: "Sent, but not filed", tone: "fail", right: NOW, say: "Sam got it. Filing didn’t work.", more: "Your reply was sent and delivered. I couldn’t save a copy to 01 Executive Office / Correspondence, because that folder is now read-only. Nothing else is affected. I’ll try once more at 9:46 and tell you either way.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Your mail service confirmed", state: "done" },
      { label: "Delivered", sub: "Sam’s mail service accepted it", state: "done" },
      { label: "Filed", sub: "Folder is read-only", state: "fail" },
    ] }, cmds: [{ word: "File it in Inbox archive", spoken: true, primary: true }, { word: "Leave it" }], hint: "Or say it your own way.", rail: 4, railFail: true,
  },
  calendar: {
    status: "Your turn, calendar", tone: "turn", right: NOW, say: "Move Dr. Patel to Thursday at 3:30?", more: "You asked for Thursday afternoon. You’re free from 2 to 5, and the clinic has 3:30 open. I’ll update your calendar and email the clinic.",
    obj: { kind: "none" }, cmds: [{ word: "Move it", spoken: true, primary: true }, { word: "Another time" }, { word: "Cancel" }], hint: "Brent approves. Anyone can pause.", rail: 2,
  },
  message: {
    status: "Your turn, Messages", tone: "turn", right: NOW, say: "Your text to Priya is ready.", more: "A text, not an email. Messages can tell you when Priya reads it, if she shares read receipts.",
    obj: { kind: "none" }, cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Brent approves. Anyone can pause.", rail: 2,
  },
  permissions: {
    status: "What VOICE can reach", tone: "idle", right: NOW, say: "What I can see, and what needs your yes.", more: "Five accounts, connected during setup on your iPhone. You can change any of them by voice, and changes apply at once.",
    obj: { kind: "none" }, cmds: [{ word: "Renew Documents", spoken: true, primary: true }, { word: "Stop using Documents" }, { word: "That’s fine" }], hint: "Nothing is ever sent, moved or paid without your yes.", rail: -1,
  },
  morning: {
    status: "Good morning · A light day", tone: "idle", right: MORNING.date, say: "Good morning, Brent. Two decisions for you.", more: "Physio at 9:30, board prep with Sam at 11, Dr. Patel at 2. Three things can wait.",
    obj: { kind: "decisions" }, cmds: [{ word: "Start with Sam", spoken: true, primary: true }, { word: "Ask about Maria", spoken: true }], hint: "Or say it your own way.", rail: -1,
  },
  crossCheck: {
    status: "Contract read · 2 open questions", tone: "turn", right: "Wed, Dec 16 · 7:52 am MST", say: "Two details need checking before you sign.", more: "You asked what changed in the Northwind contract. Claude and Gemini read it separately; your files and Arizona Corporation Commission settle three points. I can’t give legal advice.",
    obj: { kind: "compare" }, cmds: [{ word: "Ask Sam about Schedule 2", spoken: true, primary: true }, { word: "Read me clause 7" }, { word: "Not now" }], hint: "Or say it your own way.", rail: -1,
  },
  payment: {
    status: "Your turn, payment", tone: "turn", right: "Wed, Dec 16 · 9:52 am MST", say: "Pay $2,400 to Kestrel?", more: "Invoice 2291, from your business checking account ending 4410, to the same bank details as the last three payments.",
    obj: { kind: "keys" }, cmds: [{ word: "Pay it", spoken: true, primary: true }, { word: "Not now" }, { word: "Cancel" }], hint: "Nothing is paid until all three are done.", rail: 2,
  },
  away: {
    status: "Your turn, on your phone", tone: "turn", right: NOW, say: "Away from your desk? I’ll ask on your phone or your watch.", more: "The same reply, the same yes. Nothing is sent until you approve it there.",
    obj: { kind: "devices" }, hint: "Or say “VOICE” here to hear it on the ceiling instead.", rail: 2,
  },
};

/* ---------- Shared pieces. Each look styles them under its own root class. ---------- */

export function Orb({ size = "m" }: { size?: "s" | "m" | "l" }) {
  return (
    <div className={`r4-orb is-${size}`} aria-hidden="true">
      <i />
      <b />
    </div>
  );
}

/** onCommand (prototypes only) turns spoken commands into buttons that simulate Brent saying them. */
export function Commands({ cmds, hint, onCommand }: { cmds?: Cmd[]; hint?: string; onCommand?: (word: string) => void }) {
  if (!cmds?.length) return null;
  return (
    <div className="r4-cmds">
      {cmds.map((c) =>
        onCommand ? (
          <button key={c.word} type="button" onClick={() => onCommand(c.word)} className={`r4-cmd${c.spoken ? " is-spoken" : ""}${c.primary ? " is-primary" : ""}`}>
            {c.spoken ? <small>Say</small> : null}
            {c.spoken ? `“${c.word}”` : c.word}
          </button>
        ) : c.spoken ? (
          <span key={c.word} className={c.primary ? "r4-cmd is-spoken is-primary" : "r4-cmd is-spoken"} aria-label={`Say “${c.word.toLowerCase()}”`}>
            <small>Say</small>“{c.word}”
          </span>
        ) : (
          <button key={c.word} type="button" className={c.primary ? "r4-cmd is-primary" : "r4-cmd"}>
            {c.word}
          </button>
        ),
      )}
      {hint ? <p className="r4-hint">{hint}</p> : null}
    </div>
  );
}

const BADGE = { plain: "Waiting for your yes", reading: "Reading line 2 of 4", changed: "Version 2 · needs a new yes", draft: "Version 2 · kept as a draft", paused: "Paused · waiting for Brent" } as const;

export function Letter({ mode }: { mode: "plain" | "reading" | "changed" | "draft" | "paused" }) {
  const changed = mode === "changed" || mode === "draft" || mode === "paused";
  return (
    <article className={`r4-letter is-${mode}`}>
      <header>
        <span className="r4-av">{SAM.initials}</span>
        <div>
          <small>To</small>
          <b>{SAM.name}</b>
          <em className="r4-what">Email reply · then files a copy</em>
        </div>
        <span className="r4-badge">{BADGE[mode]}</span>
      </header>
      <div className="r4-letter-body">
        <p>{SAM.greeting}</p>
        {mode === "reading" ? (
          <p>
            <span className="r4-now">Tuesday works. Let’s meet</span>
            <span className="r4-later"> at 10 in my office.</span>
          </p>
        ) : changed ? (
          <p>
            {SAM.bodyChanged[0]}
            <del>{SAM.bodyChanged[1]}</del>
            <ins>{SAM.bodyChanged[2]}</ins>
            {SAM.bodyChanged[3]}
          </p>
        ) : (
          <p>{SAM.body}</p>
        )}
        <p className={mode === "reading" ? "r4-later" : undefined}>{SAM.attachLine}</p>
        <p className={mode === "reading" ? "r4-later r4-sign" : "r4-sign"}>{SAM.signoff}</p>
      </div>
      <footer>
        <span className="r4-doc">
          <i aria-hidden="true">PDF</i>
          <span>
            <small>Attached</small>
            {SAM.attachment}
          </span>
        </span>
        <span className="r4-file">
          <small>Then files a copy in</small>
          {SAM.folder}
        </span>
      </footer>
    </article>
  );
}

function Mark({ state }: { state: StepState }) {
  return (
    <i className={`r4-mark is-${state}`} aria-hidden="true">
      {state === "done" ? (
        <svg viewBox="0 0 20 20" width="100%" height="100%">
          <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : state === "fail" ? (
        <svg viewBox="0 0 20 20" width="100%" height="100%">
          <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      ) : state === "unknown" ? (
        "?"
      ) : null}
    </i>
  );
}

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="r4-steps">
      {steps.map((s) => (
        <li key={s.label} className={`is-${s.state}`}>
          <Mark state={s.state} />
          <div>
            <b>{s.label}</b>
            {s.sub ? <span>{s.sub}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Journey({ steps, count }: { steps: Step[]; count?: number }) {
  return (
    <div className="r4-journey-wrap">
      <ol className="r4-journey">
        {steps.map((s) => (
          <li key={s.label} className={`is-${s.state}`}>
            <Mark state={s.state} />
            <b>{s.label}</b>
            {s.sub ? <span>{s.sub}</span> : null}
          </li>
        ))}
      </ol>
      {count ? (
        <p className="r4-count">
          <b>{count}</b>
          <span>seconds to stop it</span>
        </p>
      ) : null}
    </div>
  );
}

export function Decisions() {
  return (
    <div className="r4-decisions">
      <div className="r4-dec-list">
        {MORNING.decisions.map((d, i) => (
          <div className="r4-dec" key={d.name}>
            <span className="r4-av">{d.initials}</span>
            <div>
              <b>{d.name}</b>
              <span>{d.what}</span>
            </div>
            <em>{i + 1}</em>
          </div>
        ))}
      </div>
      <div className="r4-day">
        {MORNING.today.map((e) => (
          <span key={e.t}>
            <b>{e.t}</b>
            {e.what}
          </span>
        ))}
      </div>
      <p className="r4-wait">
        <b>Can wait</b> {MORNING.canWait.map((c) => c.what).join(" · ")}
      </p>
    </div>
  );
}

const ROWS: { k: string; a: string; b: string; v: string; s: StepState }[] = [
  { k: "Fee", a: "$4,500 a month", b: "$4,500 a month", v: "Agree", s: "done" },
  { k: "Notice", a: "90 days", b: "60 days", v: "Both right", s: "now" },
  { k: "Company", a: "On the register", b: "On the register", v: "Verified", s: "done" },
  { k: "Sales tax", a: "Excluded?", b: "Excluded?", v: "Assumed", s: "unknown" },
  { k: "Schedule 2", a: "Not attached", b: "Not attached", v: "Can’t check", s: "unknown" },
];

export function Compare() {
  return (
    <table className="r4-compare">
      <thead>
        <tr>
          <th>Northwind letter</th>
          <th>Claude</th>
          <th>Gemini</th>
          <th>Verdict</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.k} className={`is-${r.s}`}>
            <th>{r.k}</th>
            <td>{r.a}</td>
            <td>{r.b}</td>
            <td>
              <Mark state={r.s} />
              {r.v}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Keys() {
  return (
    <div className="r4-keys">
      <div className="r4-key is-done">
        <Mark state="done" />
        <div>
          <b>Recognised · not proof</b>
          <span>“Pay two thousand four hundred to Kestrel”, matched</span>
        </div>
      </div>
      <div className="r4-key is-now">
        <Mark state="now" />
        <div>
          <b>Checked by Face ID or Watch, then your yes</b>
          <span>Face ID or your unlocked Watch checks it’s you, then say “pay it”. If neither can check, nothing is paid.</span>
        </div>
      </div>
    </div>
  );
}

export function Devices() {
  return (
    <div className="r4-devices">
      <div className="r4-phone">
        <Phone screen="approve" />
      </div>
      <div className="r4-watch">
        <Watch screen="approve" />
      </div>
    </div>
  );
}

export function WatchAsk() {
  return (
    <div className="r4-devices is-watch">
      <div className="r4-watch">
        <Watch screen="wasThatYou" />
      </div>
    </div>
  );
}

export function SceneObject({ obj }: { obj: Obj }) {
  switch (obj.kind) {
    case "heard":
      return (
        <p className="r4-heard">
          “{obj.words}
          {obj.tail ? <span> {obj.tail}</span> : null}”
        </p>
      );
    case "steps":
      return <Steps steps={obj.steps} />;
    case "letter":
      return <Letter mode={obj.mode} />;
    case "journey":
      return <Journey steps={obj.steps} count={obj.count} />;
    case "decisions":
      return <Decisions />;
    case "compare":
      return <Compare />;
    case "keys":
      return <Keys />;
    case "watch":
      return <WatchAsk />;
    case "devices":
      return <Devices />;
    default:
      return null;
  }
}
