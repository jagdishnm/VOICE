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
  | "clarify" | "paused" | "partial" | "calendar" | "message" | "permissions"
  | "network" | "expired" | "duplicate" | "timeout"
  | "captions" | "background" | "evidence" | "notice" | "document" | "recall";

export const R4_ORDER: R4Screen[] = ["rest", "listening", "working", "readback", "yourTurn", "changing", "changed", "notAYes", "notSure", "sending", "delivered", "failed", "morning", "crossCheck", "payment", "away", "clarify", "paused", "partial", "calendar", "message", "permissions", "network", "expired", "duplicate", "timeout"];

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
  /** A shorter supporting line for layouts with a narrow text column. */
  short?: string;
  /** A shorter headline for layouts with a narrow text column. */
  sayShort?: string;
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
  rest: { status: "Ready", tone: "idle", right: NOW, say: "Nothing needs you.", more: "Say “VOICE” when you want me.", obj: { kind: "none" }, rail: -1 },
  clarify: {
    status: "Checking one word", tone: "listen", right: STOP, say: "I heard “Thursday”. Did you mean Tuesday?", more: "Sam asked about Tuesday, December 22, so I’m checking before I write anything.",
    obj: { kind: "clarify", before: "Reply to Sam. ", unsure: "Thursday", after: " works. Send him the signed letter." },
    cmds: [{ word: "Tuesday", spoken: true }, { word: "Thursday", spoken: true }], hint: "Nothing is written until the day is clear.", rail: 0,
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
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Only your voice can say yes. Anyone can say “stop”.", rail: 2,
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
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "This is version 2. Your earlier yes no longer applies.", rail: 2,
  },
  notAYes: {
    status: "Nothing sent, draft kept", tone: "idle", right: NOW, say: "“Maybe later” isn’t a yes.", more: "So I haven’t sent anything. Version 2 is kept as a draft, exactly as you left it.", obj: { kind: "letter", mode: "draft" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Ask me at noon" }, { word: "Cancel" }], hint: "The draft is kept as it was.", rail: 2,
  },
  paused: {
    status: "Paused by someone in the room", tone: "idle", right: NOW, say: "Paused. Nothing was sent.", more: "Someone said “stop”. Version 2 is here, unchanged, and still needs your yes. Only you can resume or send it.",
    obj: { kind: "letter", mode: "paused" },
    cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Only Brent can send. Anyone can pause again.", rail: 2,
  },
  notSure: {
    status: "Paused · can’t confirm it’s you", tone: "fail", right: "Tue, Dec 15 · 10:40 am MST", say: "I can’t confirm that this is Brent.", more: "Someone asked me to pay Kestrel $2,400. Nothing has been paid. Brent, look at the iPhone on its stand for Face ID and I’ll read the payment back. A familiar voice or an unlocked Watch isn’t proof, so without Face ID nothing is paid.", obj: { kind: "watch" },
    cmds: [{ word: "Cancel", primary: true }], hint: "A voice I recognise isn’t proof. Nothing happens until you confirm.", rail: 2,
  },
  sending: {
    status: "Sending · you can still stop it", tone: "work", right: STOP, say: "Sending to Sam.", more: "I heard “send it” in your voice. Your mail service holds it for 30 seconds before it leaves. Anyone can say “stop” to pause it; only you can resume or cancel. Once it leaves, it can’t be unsent.",
    obj: { kind: "journey", count: 30, steps: [
      { label: "Approved", sub: "By Brent, 9:41", state: "done" },
      { label: "Held", sub: "Stoppable · mail service’s undo window", state: "now" },
      { label: "Sent", sub: "Can’t be unsent after this", state: "next" },
      { label: "Delivered", state: "next" },
    ] }, cmds: [{ word: "Stop", primary: true }], hint: "Nothing has left yet. Anyone can say “stop”.", rail: 3,
  },
  delivered: {
    status: "Done", tone: "done", right: NOW, say: "Sent, delivered and filed.", more: "Each step below says who confirmed it. Email can’t tell me if Sam has opened it, so I’ll tell you when he replies.", short: "Each step shows who confirmed it.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Confirmed by your email account", state: "done" },
      { label: "Delivered", sub: "Accepted by Sam’s mail server", state: "done" },
      { label: "Filed", sub: "01 Executive Office / Correspondence", state: "done" },
      { label: "Opened", sub: "Email can’t tell", state: "unknown" },
    ] }, hint: "I’m watching this thread and will tell you when Sam replies.", rail: 4,
  },
  failed: {
    status: "Didn’t reach Sam", tone: "fail", right: NOW, say: "Sam didn’t get it.", more: "His mail service turned the 28 MB letter away; it accepts 20 MB. Nothing was delivered or filed. I can send a view-only link instead, and nothing else changes.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "9:41", state: "done" },
      { label: "Delivered", sub: "Rejected: file too large", state: "fail" },
      { label: "Opened", sub: "Not possible", state: "next" },
    ] }, cmds: [{ word: "Send a link instead", spoken: true, primary: true }, { word: "Leave it" }], hint: "Nothing was sent.", rail: 4, railFail: true,
  },
  partial: {
    status: "Sent, but not filed", tone: "fail", right: NOW, say: "Sam got it. Filing didn’t work.", more: "Your reply was sent and delivered. I couldn’t save a copy to 01 Executive Office / Correspondence, because that folder is now read-only. Nothing else is affected. I’ll try once more at 9:46 and tell you either way.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Confirmed by your email account", state: "done" },
      { label: "Delivered", sub: "Accepted by Sam’s mail server", state: "done" },
      { label: "Filed", sub: "Folder is read-only", state: "fail" },
    ] }, cmds: [{ word: "File it in Inbox archive", spoken: true, primary: true }, { word: "Leave it" }], hint: "Sam has it. Only the filing failed.", rail: 4, railFail: true,
  },
  network: {
    status: "Not sent · connection lost", tone: "fail", right: NOW, say: "Nothing left your outbox.", more: "I lost the connection before your mail service took it. Sam has nothing. Version 2 is kept, and your yes still covers it.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Connection lost before sending", state: "fail" },
      { label: "Delivered", sub: "Nothing to deliver", state: "next" },
    ] }, cmds: [{ word: "Try again", spoken: true, primary: true }, { word: "Wait until it’s back" }], hint: "“Wait” sends it the moment the connection returns.", rail: 3, railFail: true,
  },
  expired: {
    status: "Not sent · Documents access expired", tone: "fail", right: NOW, say: "I couldn’t attach the letter.", more: "My access to your Documents ended yesterday, so I can’t reach the signed letter. Nothing was sent. Renew it on your iPhone and I’ll carry on from here.",
    obj: { kind: "journey", steps: [
      { label: "Written", sub: "Reply to Sam, version 2", state: "done" },
      { label: "Attached", sub: "Documents access expired Dec 14", state: "fail" },
      { label: "Sent", sub: "Waiting on you", state: "next" },
    ] }, cmds: [{ word: "Renew on my iPhone", spoken: true, primary: true }, { word: "Send without it" }], hint: "Sending without the letter is a new version, so it needs a new yes.", rail: 1, railFail: true,
  },
  duplicate: {
    status: "Held · already sent", tone: "idle", right: NOW, say: "You already sent this to Sam.", more: "The same reply went at 9:41 and was delivered. I’m holding the second send so Sam doesn’t get it twice.",
    obj: { kind: "journey", steps: [
      { label: "First send", sub: "Delivered 9:41", state: "done" },
      { label: "Second send", sub: "Held by me, not sent", state: "now" },
    ] }, cmds: [{ word: "Don’t send it again", spoken: true, primary: true }, { word: "Send it again" }], hint: "Sending it again needs your yes.", rail: 4,
  },
  timeout: {
    status: "Sent · delivery not confirmed", tone: "work", right: NOW, say: "It’s sent. Delivery isn’t confirmed yet.", more: "Sam’s mail service hasn’t answered for two minutes. That usually clears on its own. I won’t call it delivered until it says so.",
    obj: { kind: "journey", steps: [
      { label: "Approved", sub: "By you, 9:41", state: "done" },
      { label: "Sent", sub: "Confirmed by your email account", state: "done" },
      { label: "Delivered", sub: "No answer yet · still checking", state: "unknown" },
      { label: "Filed", sub: "After delivery", state: "next" },
    ] }, cmds: [{ word: "Tell me when you know", spoken: true, primary: true }, { word: "Send a link instead" }], hint: "Nothing is sent twice unless you say so.", rail: 3,
  },
  calendar: {
    status: "Your turn, calendar", tone: "turn", right: NOW, say: "Move Dr. Patel to Thursday at 3:30?", more: "You asked for Thursday afternoon. You’re free from 2 to 5, and the clinic has 3:30 open. I’ll update your calendar and email the clinic.",
    obj: { kind: "none" }, cmds: [{ word: "Move it", spoken: true, primary: true }, { word: "Another time" }, { word: "Cancel" }], hint: "Only your voice can say yes. Anyone can say “stop”.", rail: 2,
  },
  message: {
    status: "Your turn, Messages", tone: "turn", right: NOW, say: "Your text to Priya is ready.", more: "A text, not an email. Messages can tell you when Priya reads it, if she shares read receipts.",
    obj: { kind: "none" }, cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Only your voice can say yes. Anyone can say “stop”.", rail: 2,
  },
  permissions: {
    status: "What VOICE can reach", tone: "idle", right: NOW, say: "What I can see, and what needs your yes.", more: "Five accounts, connected during setup on your iPhone. You can change any of them by voice, and changes apply at once.",
    obj: { kind: "none" }, cmds: [{ word: "Renew Documents", spoken: true, primary: true }, { word: "Stop using Documents" }, { word: "That’s fine" }], hint: "Nothing is ever sent, moved or paid without your yes.", rail: -1,
  },
  captions: {
    status: "Text mode · VOICE writes everything", tone: "turn", right: NOW, say: "Everything I say is written here.", more: "For a room where sound doesn’t reach Brent, or someone who can’t hear it. The same question, the same choices, nothing only spoken.",
    obj: { kind: "none" }, cmds: [{ word: "Send it", spoken: true, primary: true }, { word: "Change" }, { word: "Cancel" }], hint: "Answer by voice, or with Switch Control on the iPhone stand.", rail: 2,
  },
  background: {
    status: "Running while you rest", tone: "work", right: NOW, say: "Two things are running. One needs you.", more: "Nothing here sends, pays or signs on its own. Anything that changes the world waits for your yes.",
    obj: { kind: "none" }, cmds: [{ word: "Start with Maria", spoken: true, primary: true }, { word: "What’s waiting?" }, { word: "Stop the board pack" }], hint: "Say a task’s name to hear it, or “stop” to pause one.", rail: -1,
  },
  evidence: {
    status: "How this was checked", tone: "idle", right: "Tue, Dec 15 · 10:20 am MST", say: "Who said what, and what proves it.", more: "Two models read the contract; only the contract and the state register count as proof. One model wasn’t available, so I didn’t use it.",
    obj: { kind: "none" }, cmds: [{ word: "Read me clause 7", spoken: true, primary: true }, { word: "Ask another model" }, { word: "That’s enough" }], hint: "A model’s answer is never shown as a fact.", rail: -1,
  },
  notice: {
    status: "Something arrived", tone: "turn", right: "Tue, Dec 15 · 11:52 am MST", say: "Sam sent the countersigned letter.", more: "You asked me to watch for it this morning. It’s the same letter, now signed by Sam, 2 pages. I haven’t filed it yet.",
    obj: { kind: "none" }, cmds: [{ word: "File it", spoken: true, primary: true }, { word: "Read it to me" }, { word: "Later" }], hint: "Only things you asked me to watch, or that need you today, interrupt.", rail: -1,
  },
  document: {
    status: "Your turn, Documents", tone: "turn", right: NOW, say: "I found the board pack and summarised it.", more: "Version 3 from Sam, shared yesterday. I’ll attach it to your reply only if you say so.",
    obj: { kind: "none" }, cmds: [{ word: "Attach it", spoken: true, primary: true }, { word: "Read the summary" }, { word: "Not this one" }], hint: "Nothing is shared without your yes.", rail: 2,
  },
  recall: {
    status: "From your history", tone: "idle", right: NOW, say: "Sam said the notice period should be 90 days.", more: "In his email of Dec 14, 4:12 pm, about the Northwind contract. That matches clause 7.2.",
    obj: { kind: "none" }, cmds: [{ word: "Read his email", spoken: true, primary: true }, { word: "What did I approve?" }, { word: "That’s all" }], hint: "Ask about any person, document or task by name.", rail: -1,
  },
  morning: {
    status: "Good morning · A light day", tone: "idle", right: MORNING.date, say: "Good morning, Brent. Two decisions for you.", more: "Physio at 9:30, board prep with Sam at 11, Dr. Patel at 2. Three things can wait.", sayShort: "Good morning, Brent.", short: "Two decisions today. Otherwise a light day.",
    obj: { kind: "decisions" }, cmds: [{ word: "Start with Sam", spoken: true, primary: true }, { word: "Ask about Maria", spoken: true }], hint: "Say “Start with Sam”, or name another.", rail: -1,
  },
  crossCheck: {
    status: "Contract read · 3 open questions", tone: "turn", right: "Tue, Dec 15 · 10:20 am MST", say: "Three items need your attention before you sign.", more: "You asked what changed in the Northwind contract. Claude and Gemini read it separately; two points match their sources. They disagreed on notice; clause 7.2 says 90 days. Sales tax and Schedule 2 have no evidence. I can’t give legal advice.",
    short: "Claude and Gemini read the Northwind contract separately. Two points match their sources; notice is a conflict. Sales tax and Schedule 2 have no evidence. I can’t give legal advice.",
    obj: { kind: "compare" }, cmds: [{ word: "Ask Sam about Schedule 2", spoken: true, primary: true }, { word: "Read me clause 7" }, { word: "Not now" }], hint: "Nothing signs without you.", rail: -1,
  },
  payment: {
    status: "Your turn, payment", tone: "turn", right: "Tue, Dec 15 · 10:40 am MST", say: "Pay $2,400 to Kestrel?", more: "Kestrel Studio LLC, invoice 2291: the March design retainer, $2,400 in full. One payment today, from business checking ··4410 to Kestrel’s saved account ··7781, the same as the last three payments. No fees. Face ID first, then your yes.",
    obj: { kind: "keys" }, cmds: [{ word: "Pay it", spoken: true, primary: true }, { word: "Not now" }, { word: "Cancel" }], hint: "“Not now” keeps it for later. “Cancel” drops it.", rail: 2,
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
  // Every command can be spoken, so one "Say" signifies the whole group and every word is quoted.
  // Voice only: the commands are words to say, set as text, never buttons. (Only the simulated prototype makes them clickable.)
  return (
    <div className="r4-cmds" role="group" aria-label="What you can say">
      <span className="r4-cmds-say" aria-hidden="true">Say</span>
      {cmds.map((c) =>
        onCommand ? (
          <button key={c.word} type="button" onClick={() => onCommand(c.word)} aria-label={`Say “${c.word.toLowerCase()}”`} className={`r4-cmd is-spoken${c.primary ? " is-primary" : ""}`}>
            “{c.word}”
          </button>
        ) : (
          <span key={c.word} className={`r4-cmd is-spoken${c.primary ? " is-primary" : ""}`}>“{c.word}”</span>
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
          <em className="r4-what">Email reply</em>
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
      <footer className="r4-chips">
        <span className="r4-chip">
          <svg className="r4-chip-ico" viewBox="0 0 16 20" aria-hidden="true">
            <path d="M2.5 1.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z M9.5 1.5v4h4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          Signed letter to the board, PDF
        </span>
        <span className="r4-chip">
          <svg className="r4-chip-ico" viewBox="0 0 20 16" aria-hidden="true">
            <path d="M1.5 3.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Files to {SAM.folder}
        </span>
      </footer>
    </article>
  );
}

export function Mark({ state }: { state: StepState }) {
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
        {MORNING.decisions.map((d) => (
          <div className="r4-dec" key={d.name}>
            <span className="r4-av">{d.initials}</span>
            <div>
              <b>{d.name}</b>
              <span>{d.what}</span>
            </div>
            <em>Say “{d.say}”</em>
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
  { k: "Fee", a: "$4,500 a month", b: "$4,500 a month", v: "Matches · clause 4.1", s: "done" },
  { k: "Notice", a: "90 days", b: "60 days", v: "Conflict · clause says 90", s: "fail" },
  { k: "Company", a: "On the register", b: "On the register", v: "Matches · register", s: "done" },
  { k: "Sales tax", a: "Models assumed excluded", b: "Models assumed excluded", v: "No clause · your call", s: "unknown" },
  { k: "Schedule 2", a: "Not attached", b: "Not attached", v: "Not found · ask Sam", s: "unknown" },
];

/** compact: one "what they read" column, both answers shown only where Claude and Gemini differ. */
export function Compare({ compact }: { compact?: boolean } = {}) {
  return (
    <table className={`r4-compare${compact ? " is-compact" : ""}`}>
      <thead>
        <tr>
          <th>{compact ? "Contract" : "Northwind letter"}</th>
          {compact ? <th>What they read</th> : <><th>Claude</th><th>Gemini</th></>}
          <th>Verdict</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.k} className={`is-${r.s}`}>
            <th>{r.k}</th>
            {compact ? (
              <td>{r.a === r.b ? r.a.replace("?", "") : `Claude ${r.a.replace(" days", "")} · Gemini ${r.b.replace(" days", "")}`}</td>
            ) : (
              <>
                <td>{r.a}</td>
                <td>{r.b}</td>
              </>
            )}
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
          <span>Face ID on your iPhone checks it’s you, then say “pay it”. Without Face ID, nothing is paid.</span>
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
        <Watch screen="check" />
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
