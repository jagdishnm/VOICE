import "../voice.css";
import "../runbook.css";
import "../envoy.css";
import "./r4.css";
import { ContourHalo, DotField, Tide, phaseOf } from "../VoiceForms";
import { Commands, Compare, Mark, SCENES, SceneObject, Steps, type R4Screen, type Scene } from "./scenes";
import { R5Access, R5Chat, R5Event } from "../r5/Signature";
import { MORNING } from "../data";

/** A misheard word: Brent's sentence, the one unsure word marked, then VOICE's question. */
function Clarify({ s }: { s: Scene }) {
  if (s.obj.kind !== "clarify") return null;
  return (
    <>
      <p className="r4-clarify">
        “{s.obj.before}
        <mark>{s.obj.unsure}</mark>
        {s.obj.after}”
      </p>
      <h1 className="r4-say">{s.say}</h1>
      {s.more ? <p className="r4-more">{s.more}</p> : null}
    </>
  );
}

/** Progress and confirmation as a short ledger: one line per fact, and who confirmed it. */
const OUTCOME: { k: string; by: string; st: "done" | "unknown" }[] = [
  { k: "Approved", by: "By you, 9:41", st: "done" },
  { k: "Sent", by: "Confirmed by your email account", st: "done" },
  { k: "Delivered", by: "Accepted by Sam’s mail server", st: "done" },
  { k: "Filed", by: "01 Executive Office / Correspondence", st: "done" },
  { k: "Opened", by: "Email can’t tell", st: "unknown" },
];
function Outcome() {
  return (
    <ol className="r4-outcome">
      {OUTCOME.map((o) => (
        <li key={o.k} className={`is-${o.st}`}>
          <Mark state={o.st} />
          <b>{o.k}</b>
          <span>{o.by}</span>
        </li>
      ))}
    </ol>
  );
}

/** Morning brief, simply: the two decisions, then the day in one row. */
const BRIEF_NEEDS: Record<string, string> = { "Sam Whitfield": "Your reply is ready", "Maria Lopez": "Budget approval · due 5 pm today" };
function Brief() {
  return (
    <div className="r4-brief">
      {MORNING.decisions.map((d, i) => (
        <div key={d.name} className="r4-brief-need">
          <span className="r4-brief-n">{i + 1}</span>
          <div>
            <b>{d.name}</b>
            <span>{BRIEF_NEEDS[d.name] ?? d.what}</span>
          </div>
        </div>
      ))}
      <div className="r4-brief-day">
        {MORNING.today.map((t) => (
          <div key={t.t}>
            <b>{t.t}</b>
            <span>{t.what}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Calendar, Messages and access have their own objects; everything else uses the shared scene object. */
function Body({ screen, s }: { screen: R4Screen; s: Scene }) {
  if (screen === "calendar") return <R5Event />;
  if (screen === "message") return <R5Chat />;
  if (screen === "permissions") return <R5Access />;
  if (screen === "crossCheck") return <Compare compact />;
  if (screen === "delivered") return <Outcome />;
  if (screen === "morning") return <Brief />;
  return <SceneObject obj={s.obj} />;
}

function Top({ s }: { s: Scene }) {
  return (
    <header className="r4-top">
      <span className="r4-status" role="status">
        <i />
        {s.status}
      </span>
      <span className="r4-right">{s.right}</span>
    </header>
  );
}

/* ---------------------------------------------------------------------------------------------
   A · Ember. Warm dark room, one glowing ember that is VOICE. The left column is its subtitle,
   in large sans type; the thing being decided sits on a dark card to the right.
   Signature: during the stop window the ring around the ember drains, so time to stop is the light.
---------------------------------------------------------------------------------------------- */
/** Screens with three or more commands put them in one row across the bottom, so the two halves stay balanced. */
const EMBER_FOOT: R4Screen[] = ["crossCheck"];
const EMBER_CENTER: R4Screen[] = ["rest", "listening", "changing", "clarify"];

export function Ember({ screen }: { screen: R4Screen }) {
  const s = SCENES[screen];
  const centered = EMBER_CENTER.includes(screen);
  return (
    <div className={`vx r4 r4a tone-${s.tone} is-${screen}`}>
      <Top s={s} />
      {centered ? (
        <main className="r4a-center">
          <ContourHalo size={screen === "clarify" ? 150 : screen === "rest" ? 260 : 200} phase={phaseOf(screen)} />
          <p className="r4-who">{s.who ?? "VOICE"}</p>
          {s.obj.kind === "clarify" ? <Clarify s={s} /> : s.obj.kind === "heard" ? <SceneObject obj={s.obj} /> : <h1 className="r4-say">{s.say}</h1>}
          {s.more && s.obj.kind !== "clarify" ? <p className="r4-more">{s.more}</p> : null}
          {s.obj.kind === "clarify" ? <Commands cmds={s.cmds} hint={s.hint} /> : null}
        </main>
      ) : (
        <main className="r4a-split">
          <section className="r4a-voice">
            <div className="r4a-ember">
              <ContourHalo size={120} rings={9} phase={phaseOf(screen)} />
              {screen === "sending" ? (
                <svg className="r4a-ring" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" pathLength={100} />
                  <circle cx="60" cy="60" r="54" pathLength={100} className="is-left" strokeDasharray="100 100" />
                </svg>
              ) : null}
            </div>
            <p className="r4-who">VOICE</p>
            <h1 className="r4-say">{s.sayShort ?? s.say}</h1>
            {s.short ?? s.more ? <p className="r4-more">{s.short ?? s.more}</p> : null}
            {EMBER_FOOT.includes(screen) ? null : <Commands cmds={s.cmds} hint={s.hint} />}
            {!s.cmds?.length && s.hint ? <p className="r4a-next">{s.hint}</p> : null}
          </section>
          <section className="r4a-card">
            <Body screen={screen} s={s} />
          </section>
        </main>
      )}
      {!centered && EMBER_FOOT.includes(screen) ? (
        <footer className="r4a-foot">
          <Commands cmds={s.cmds} />
          {s.hint ? <p className="r4a-foot-hint">{s.hint}</p> : null}
        </footer>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------
   B · Console. Brent’s day as a queue VOICE works through, the current task as a rail of stops,
   and a voice bar that always carries what VOICE is saying. Graphite, one mint for “now”.
   Signature: the queue is spoken (“next”, “go to Maria”) and shares its status shapes with the rail.
---------------------------------------------------------------------------------------------- */
const QUEUE = [
  { id: "sam", t: "Reply to Sam", s: "Your reply, signed letter" },
  { id: "nw", t: "Northwind letter", s: "Cross-check with two AIs" },
  { id: "pay", t: "Pay Kestrel", s: "$2,400, invoice 2291" },
  { id: "maria", t: "March budget", s: "Maria needs your approval" },
  { id: "priya", t: "Dinner on Friday", s: "Priya, can wait" },
  { id: "rx", t: "Refill prescription", s: "By Thursday" },
];
const RAIL = ["Heard", "Written", "Your yes", "Sent", "Delivered"];

function queueFor(screen: R4Screen) {
  if (screen === "crossCheck") return "nw";
  if (screen === "payment") return "pay";
  if (screen === "rest" || screen === "morning") return "";
  return "sam";
}

export function Console({ screen }: { screen: R4Screen }) {
  const s = SCENES[screen];
  const current = queueFor(screen);
  return (
    <div className={`vx r4 r4b tone-${s.tone} is-${screen}`}>
      <aside className="r4b-side">
        <p className="r4b-mark">
          <i />
          VOICE
        </p>
        <p className="r4b-side-h">Today</p>
        <ol>
          {QUEUE.map((q) => (
            <li key={q.id} className={q.id === current ? `is-current tone-${s.tone}` : q.id === "sam" && (screen === "delivered") ? "is-done" : undefined}>
              <i />
              <div>
                <b>{q.t}</b>
                <span>{q.s}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="r4b-side-say">
          Say <b>“next”</b> or a name to move.
        </p>
      </aside>
      <div className="r4b-main">
        <Top s={s} />
        {s.rail >= 0 ? (
          <ol className="r4b-rail">
            {RAIL.map((r, i) => (
              <li key={r} className={i < s.rail ? "is-done" : i === s.rail ? (s.railFail ? "is-fail" : "is-now") : undefined}>
                <i />
                {r}
              </li>
            ))}
          </ol>
        ) : null}
        <main className="r4b-stage">
          <div className="r4b-head">
            <h1 className="r4-say">{s.say}</h1>
            {s.more && s.obj.kind !== "heard" ? <p className="r4-more">{s.more}</p> : null}
          </div>
          <SceneObject obj={s.obj} />
          {screen === "listening" ? <DotField cols={56} rows={8} width={1000} height={150} /> : null}
        </main>
        <footer className="r4b-bar">
          <span className="r4b-wave" aria-hidden="true">
            <DotField cols={9} rows={7} width={60} height={42} phase={phaseOf(screen)} />
          </span>
          <div className="r4b-caption">
            <b>VOICE</b>
            <span>{s.obj.kind === "heard" ? s.more : s.hint ?? s.status}</span>
          </div>
          <Commands cmds={s.cmds} hint={s.hint} />
        </footer>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------
   C · Daylight. Morning light, paper and an iridescent presence.
   Signature: the orb’s colour is the status (sky blue listening, amber working, rose your turn,
   green done, red failed), and versions are real paper: Version 1 is fanned out behind Version 2.
---------------------------------------------------------------------------------------------- */
const DAY_CENTER: R4Screen[] = ["rest", "listening", "working", "changing", "clarify"];

export function Daylight({ screen }: { screen: R4Screen }) {
  const s = SCENES[screen];
  const centered = DAY_CENTER.includes(screen);
  const letter = s.obj.kind === "letter";
  return (
    <div className={`vx r4 r4c tone-${s.tone} is-${screen}`}>
      <Top s={s} />
      {centered ? (
        <main className="r4c-center">
          <Tide width={760} height={190} phase={phaseOf(screen)} />
          {s.obj.kind === "clarify" ? <Clarify s={s} /> : s.obj.kind === "heard" ? <SceneObject obj={s.obj} /> : <h1 className="r4-say">{s.say}</h1>}
          {s.obj.kind === "steps" ? <Steps steps={s.obj.steps} /> : null}
        </main>
      ) : letter ? (
        <main className="r4c-paper">
          <div className={`r4c-stack is-${s.obj.kind === "letter" ? s.obj.mode : ""}`}>
            {s.obj.kind === "letter" && (s.obj.mode === "changed" || s.obj.mode === "draft") ? <span className="r4c-v1">Version 1 · never sent</span> : null}
            <span className="r4c-clip">PDF, 2 pages</span>
            <SceneObject obj={s.obj} />
          </div>
        </main>
      ) : (
        <main className="r4c-split">
          <section>
            <h1 className="r4-say">{s.sayShort ?? s.say}</h1>
            {s.short ?? s.more ? <p className="r4-more">{s.short ?? s.more}</p> : null}
          </section>
          <section className="r4c-card">
            <Body screen={screen} s={s} />
          </section>
        </main>
      )}
      <footer className="r4c-dock">
        <Tide width={96} height={44} phase={phaseOf(screen)} />
        <div className="r4c-caption">
          <b>{letter ? `VOICE · ${s.say}` : "VOICE"}</b>
          <span>{s.obj.kind === "clarify" ? s.hint : centered || letter ? (s.more ?? s.say) : s.hint ?? s.status}</span>
        </div>
        <Commands cmds={s.cmds} />
      </footer>
    </div>
  );
}
