import "./voice.css";
import "./runbook.css";
import { Top, type CeilingScreen } from "./Ceiling";
import { CommandScope, Commands, STOP, seconds, useCount, type Command } from "./commands";
import { MORNING, SAM } from "./data";
import { Dial } from "./VoiceForms";

/** Linear-style state marks, told apart by shape: empty, half, done, dashed, crossed. */
type Mark = "todo" | "active" | "done" | "unknown" | "fail";
function Glyph({ mark, size = 28 }: { mark: Mark; size?: number }) {
  const c = { todo: "#8b939d", active: "#8ab4ff", done: "#eef1f4", unknown: "#8b939d", fail: "#f2555a" }[mark];
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      {mark === "done" ? (
        <>
          <circle cx="14" cy="14" r="12" fill={c} />
          <path d="M8.5 14.5l3.5 3.5 7.5-8" fill="none" stroke="#0c0d0f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : mark === "active" ? (
        <>
          <circle cx="14" cy="14" r="11" fill="none" stroke={c} strokeWidth="3" />
          <path d="M14 7a7 7 0 0 1 0 14z" fill={c} />
        </>
      ) : mark === "fail" ? (
        <>
          <circle cx="14" cy="14" r="12" fill={c} />
          <path d="M9.5 9.5l9 9M18.5 9.5l-9 9" stroke="#0c0d0f" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <circle cx="14" cy="14" r="11" fill="none" stroke={c} strokeWidth="3" strokeDasharray={mark === "unknown" ? "3 4" : undefined} />
      )}
    </svg>
  );
}

function Line({ n, k, v, mark, now, letter }: { n: number; k: string; v: string | string[]; mark: Mark; now?: boolean; letter?: boolean }) {
  return (
    <div className={now ? "vb-line is-now" : "vb-line"}>
      <span className="vb-n">{n}</span>
      <div>
        <p className="vb-k">{k}</p>
        {Array.isArray(v) ? v.map((line) => <p key={line} className={letter ? "vb-v is-letter" : "vb-v"}>{line}</p>) : <p className={letter ? "vb-v is-letter" : "vb-v"}>{v}</p>}
      </div>
      <Glyph mark={mark} />
    </div>
  );
}

function Panel({ title, props }: { title: string; props: [string, string, ("accent" | "negative")?][] }) {
  return (
    <div className="vb-panel">
      <p className="vb-ptitle">{title}</p>
      {props.map(([k, v, tone]) => (
        <div className="vb-prop" key={k}>
          <p className="vb-pk">{k}</p>
          <p className={tone ? `vb-pv is-${tone}` : "vb-pv"}>{v}</p>
        </div>
      ))}
    </div>
  );
}

const REPLY_PROPS: [string, string][] = [
  ["To", SAM.name],
  ["Attached", SAM.attachment],
  ["Files to", SAM.folder],
  ["Approval", "Level 2, check the details"],
];

function ReplyLines({ now, marks }: { now?: number; marks: Mark[] }) {
  return (
    <div className="vb-lines">
      <Line n={1} k="To" v={SAM.name} mark={marks[0]} now={now === 1} />
      <Line n={2} k="Says" v={SAM.letter} mark={marks[1]} now={now === 2} letter />
      <Line n={3} k="Attached" v={SAM.attachment} mark={marks[2]} now={now === 3} />
      <Line n={4} k="Files to" v={SAM.folder} mark={marks[3]} now={now === 4} />
    </div>
  );
}

/** Where this request is, Linear-style: the same five steps on every flow screen. */
const STEPS = ["Heard", "Written", "Your yes", "Sent", "Delivered"] as const;
function Steps({ at }: { at: number }) {
  return (
    <ol className="vb-steps">
      {STEPS.map((s, i) => (
        <li key={s} className={i < at ? "is-done" : i === at ? "is-now" : undefined}>
          {i < at ? <Glyph mark="done" size={20} /> : <Glyph mark={i === at ? "active" : "todo"} size={20} />}
          {s}
        </li>
      ))}
    </ol>
  );
}
function TitleBar({ title, at }: { title: string; at: number }) {
  return (
    <div className="vb-titlebar">
      <h1 className="vb-title">{title}</h1>
      <Steps at={at} />
    </div>
  );
}

type LogRow = [string, Mark, string, boolean?];
function Log({ rows }: { rows: LogRow[] }) {
  return (
    <ol className="vb-log">
      {rows.map(([t, m, text, isNew]) => (
        <li key={t + text} className={isNew ? "is-new" : undefined}>
          <time>{t}</time>
          <Glyph mark={m} />
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

/** B · Runbook. Same states, props and behaviour as A; a different idea of what VOICE is. */
export function CeilingB({ screen, count = 30, onCommand }: { screen: CeilingScreen; count?: number; onCommand?: (c: Command) => void }) {
  return (
    <CommandScope count={count} onCommand={onCommand}>
      <ScreenB screen={screen} />
    </CommandScope>
  );
}

function ScreenB({ screen }: { screen: CeilingScreen }) {
  const count = useCount();
  const shell = (top: JSX.Element, main: JSX.Element, panel?: JSX.Element, after?: JSX.Element) => (
    <div className="vx vx-b vx-ceil">
      {top}
      <div className="vb-grid">
        <div className="vb-main">{main}</div>
        {panel ?? <span />}
      </div>
      {after}
    </div>
  );

  switch (screen) {
    case "rest":
      return shell(
        <Top label="Today" mark="ink" />,
        <>
          <h1 className="vb-statement">Nothing needs you.</h1>
          <div className="vb-group">
            <h2>Running <em>1</em></h2>
            <div className="vb-row"><Glyph mark="active" /><span>Board pack summary <small>Gemini, 3 of 5 sections</small></span><small>about 4 min</small></div>
          </div>
          <div className="vb-group">
            <h2>Waiting on others <em>1</em></h2>
            <div className="vb-row"><Glyph mark="todo" /><span>Move dentist to Friday <small>asked the clinic at 9:12</small></span><small>no reply yet</small></div>
          </div>
        </>,
        <Panel title="Say “VOICE” when you want me" props={[["Done today", "3"], ["Needs you", "0"], ["Next", "Priya, 10:00"]]} />,
      );

    case "listening":
      return shell(
        <Top label="Listening" mark="ring" right={STOP} />,
        <>
          <div className="vb-dial"><Dial size={132} /><span>Heard 3 phrases · listening</span></div>
          <p className="vb-k">Brent</p>
          <h1 className="vb-said">
            Reply to Sam. Tuesday works. Send him the signed letter <span className="vb-tentative">and file it…</span>
          </h1>
        </>,
        <Panel title="Taking shape as you speak" props={[["Task", "Reply", "accent"], ["To", "Sam (Whitfield or Lee?)"], ["Attach", "Signed letter"], ["File", "Yes"]]} />,
      );

    case "working":
      return shell(
        <Top label="Working, about 5 seconds" right={STOP} />,
        <>
          <div className="vb-dial"><Dial size={104} phase="think" /><span>Step 3 of 4 · writing it in your words</span></div>
          <TitleBar title={`Reply to ${SAM.name}`} at={1} />
          <div className="vb-group">
            <div className="vb-row"><Glyph mark="done" /><span>Found his email <small>“Could we move our call to next week?” yesterday, 4:12 pm</small></span><span /></div>
            <div className="vb-row"><Glyph mark="done" /><span>Found the signed letter <small>Drive, Northwind folder</small></span><span /></div>
            <div className="vb-row"><Glyph mark="active" /><span>Writing the reply <small>“Tuesday” means Tuesday, December 22</small></span><span /></div>
            <div className="vb-row"><Glyph mark="todo" /><span style={{ color: "var(--faint)" }}>Read it to you</span><span /></div>
          </div>
        </>,
        <Panel title="Properties" props={REPLY_PROPS} />,
      );

    case "readback":
      return shell(
        <Top label="Reading line 2 of 4" right={STOP} />,
        <>
          <TitleBar title={`Reply to ${SAM.name}`} at={1} />
          <ReplyLines now={2} marks={["done", "active", "todo", "todo"]} />
        </>,
        <Panel title="Say a number to change that line" props={[["Approval", "Level 2, check the details"], ["Heard from", "Brent, voice matched"]]} />,
      );

    case "yourTurn":
      return shell(
        <Top label="Your turn" mark="diamond" />,
        <>
          <TitleBar title={`Reply to ${SAM.name}`} at={2} />
          <ReplyLines marks={["done", "done", "done", "done"]} />
        </>,
        <Panel title="Checked with you" props={[["Lines read", "4 of 4"], ["Approval", "Level 2, check the details"], ["To change", "Say “change two”"]]} />,
        <Commands items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Say it to send. Anyone can pause." />,
      );

    case "notSure":
      return shell(
        <Top label="Not sure it was you" mark="negative" />,
        <>
          <h1 className="vb-statement">Was that you, Brent?</h1>
          <div className="vb-group">
            <div className="vb-row"><Glyph mark="done" /><span>Read the reply to you</span><span /></div>
            <div className="vb-row"><Glyph mark="fail" /><span>Heard “yes” <small>voice match low, another voice in the room</small></span><span /></div>
            <div className="vb-row"><Glyph mark="todo" /><span style={{ color: "var(--faint)" }}>Send <small>waiting, nothing has been sent</small></span><span /></div>
          </div>
        </>,
        <Panel title="Ways to confirm" props={[["Your voice", "Say “send it”, once it’s you"], ["Checked by", "Face ID or your unlocked Watch"]]} />,
        <Commands items={[{ word: "Send it", primary: true }, { word: "Cancel" }]} hint="Only Brent’s voice or Watch can send. Anyone can pause." />,
      );

    case "sending":
      return shell(
        <Top label={`Sending in ${seconds(count)}`} right={STOP} />,
        <>
          <TitleBar title={`Reply to ${SAM.name}`} at={3} />
          <Log rows={[["9:40", "done", "Drafted and read to you"], ["9:41", "done", "You said “send it”, voice matched"], ["9:41", "active", `Sends in ${seconds(count)}`, true], ["", "todo", "Delivered"], ["", "todo", "Read"]]} />
        </>,
        <div className="vb-panel" style={{ alignItems: "flex-start" }}>
          <p className="vb-ptitle">Stop window</p>
          <p className="vb-count">{count}</p>
          <p className="vb-k">Nothing has left yet.</p>
          <Commands items={[{ word: "Stop" }]} />
        </div>,
      );

    case "delivered":
      return shell(
        <Top label="Done" mark="ink" />,
        <>
          <div className="vb-dial"><Dial size={104} phase="done" /><span>Closed · every step confirmed by a service</span></div>
          <h1 className="vb-statement">Delivered to Sam.</h1>
          <Log rows={[["9:41", "done", "Approved by Brent"], ["9:41", "done", "Sent"], ["9:41", "done", "Delivered, Sam’s mail service accepted it"], ["9:41", "done", `Filed in ${SAM.folder}`], ["", "unknown", "Opened: not available, email doesn’t report this", true]]} />
        </>,
        <Panel title="Next" props={[["I’ll tell you", "When Sam replies"]]} />,
      );

    case "failed":
      return shell(
        <Top label="Didn’t reach Sam" mark="negative" />,
        <>
          <h1 className="vb-statement">Sam didn’t get it.</h1>
          <Log rows={[["9:41", "done", "Approved by Brent"], ["9:41", "done", "Sent"], ["9:41", "fail", "Rejected: letter is 28 MB, Sam’s mail service accepts 20 MB", true], ["", "todo", "Not filed, nothing was delivered"]]} />
        </>,
        <Panel title="The fix" props={[["Change line 3", "Attach a view-only link instead", "accent"], ["Everything else", "Stays the same"]]} />,
        <Commands items={[{ word: "Send a link instead", primary: true }, { word: "Leave it" }]} />,
      );

    case "morning":
      return shell(
        <Top label={`Good morning · ${MORNING.mood}`} right={MORNING.date} />,
        <>
          <h1 className="vb-title">Decisions for you</h1>
          <div className="vb-lines">
            {MORNING.decisions.map((d, i) => (
              <Line key={d.name} n={i + 1} k={d.name} v={d.what} mark="todo" />
            ))}
          </div>
          <div className="vb-group">
            <h2>Can wait <em>{MORNING.canWait.length}</em></h2>
            {MORNING.canWait.map((c) => (
              <div className="vb-row" key={c.what}><Glyph mark="todo" /><span>{c.what}</span><small>{c.when}</small></div>
            ))}
          </div>
        </>,
        <Panel title="To know today" props={[...MORNING.today.map((e) => [e.t, e.what] as [string, string]), ["Say", "“One” or “two” to start"]]} />,
      );

    case "changing":
      return shell(
        <Top label="Changing only the time" right={STOP} />,
        <>
          <TitleBar title={`Reply to ${SAM.name}`} at={1} />
          <ol className="vb-turns">
            <li><span>Done · You</span><p>“Change the meeting time to 11.”</p></li>
            <li className="is-now"><span>Now · VOICE</span><p>Changing 10 to 11. Nothing else.</p></li>
            <li><span>Next · VOICE</span><p>“Let’s meet at 11 in my office.” Nothing else changed.</p></li>
          </ol>
        </>,
        <Panel title="Change" props={[["Line 2", "10 becomes 11", "accent"], ["Lines 1, 3, 4", "Unchanged"]]} />,
      );

    case "changed":
      return shell(
        <Top label="Changed. Your turn again" mark="diamond" />,
        <>
          <TitleBar title={`Reply to ${SAM.name}`} at={2} />
          <div className="vb-lines">
            <Line n={1} k="To" v={SAM.name} mark="done" />
            <div className="vb-line is-now">
              <span className="vb-n">2</span>
              <div>
                <p className="vb-k">Says, changed</p>
                <p className="vb-v is-letter">
                  {SAM.greeting} {SAM.bodyChanged[0]}<del>{SAM.bodyChanged[1]}</del><ins>{SAM.bodyChanged[2]}</ins>{SAM.bodyChanged[3]} {SAM.attachLine} {SAM.signoff}
                </p>
              </div>
              <Glyph mark="active" />
            </div>
            <Line n={3} k="Attached" v={SAM.attachment} mark="done" />
            <Line n={4} k="Files to" v={SAM.folder} mark="done" />
          </div>
        </>,
        <Panel title="Versions" props={[["Version 1", "Never sent"], ["Version 2", "Needs a new yes", "accent"]]} />,
        <Commands items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Only line 2 changed, so I need your yes again." />,
      );

    case "notAYes":
      return shell(
        <Top label="Nothing sent, draft kept" mark="ring" />,
        <>
          <h1 className="vb-statement">That isn’t a yes.</h1>
          <Log rows={[["10:40", "done", "Changed line 2: 10 becomes 11"], ["10:41", "unknown", "You said “maybe later”", true], ["", "todo", "Not sent. Version 2 kept as a draft"]]} />
        </>,
        <Panel title="Versions" props={[["Version 1", "Never sent"], ["Version 2", "Not sent, kept as a draft", "accent"]]} />,
        <Commands items={[{ word: "Send it", primary: true }, { word: "Ask me at noon" }, { word: "Cancel" }]} />,
      );

    case "crossCheck":
      return shell(
        <Top label="Cross-check done" right="Wed, Dec 16 · 7:52" />,
        <>
          <h1 className="vb-title">Northwind letter, checked twice</h1>
          <table className="vb-table">
            <thead>
              <tr><th>Item</th><th>Claude</th><th>Gemini</th><th>Verdict</th></tr>
            </thead>
            <tbody>
              <tr><td>Fee</td><td>$4,500 a month</td><td>$4,500 a month</td><td><span className="vb-verdict"><Glyph mark="done" size={22} />Agree</span></td></tr>
              <tr className="is-now"><td>Notice</td><td>90 days (9.2)</td><td>60 days (9.1)</td><td><span className="vb-verdict"><Glyph mark="active" size={22} />Both right</span></td></tr>
              <tr><td>Company</td><td colSpan={2}>Matches the public register</td><td><span className="vb-verdict"><Glyph mark="done" size={22} />Verified</span></td></tr>
              <tr><td>Sales tax</td><td colSpan={2}>Both assume it’s excluded</td><td><span className="vb-verdict"><Glyph mark="unknown" size={22} />Assumed</span></td></tr>
              <tr><td>Schedule 2</td><td colSpan={2}>Mentioned, not attached</td><td><span className="vb-verdict"><Glyph mark="unknown" size={22} />Can’t check</span></td></tr>
            </tbody>
          </table>
        </>,
        <Panel title="Before you sign" props={[["Ask Sam", "Sales tax and Schedule 2", "accent"]]} />,
        <Commands items={[{ word: "Ask Sam", primary: true }, { word: "Not now" }]} />,
      );

    case "payment":
      return shell(
        <Top label="Your turn, payment" mark="diamond" right="Wed, Dec 16 · 9:52" />,
        <>
          <h1 className="vb-title">Pay Kestrel</h1>
          <div className="vb-lines">
            <Line n={1} k="Pay" v="Kestrel Building Services" mark="done" />
            <Line n={2} k="Amount" v="$2,400.00" mark="done" />
            <Line n={3} k="From" v="Business checking ending 4410" mark="done" />
            <Line n={4} k="For" v="Invoice 2291, due Friday" mark="done" />
          </div>
        </>,
        <Panel title="Recognised, checked, your yes" props={[["Recognised", "Sounded like Brent · not proof"], ["Checked", "Face ID or unlocked Watch, no tapping"], ["Your yes", "Say “pay it” for this exact payment", "accent"]]} />,
        <Commands items={[{ word: "Stop" }]} hint="Nothing is paid until it’s checked and you say “pay it”." />,
      );

    default:
      return shell(<Top />, <span />);
  }
}
