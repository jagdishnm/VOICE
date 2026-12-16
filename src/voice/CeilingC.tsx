import "./voice.css";
import "./envoy.css";
import { Top, type CeilingScreen } from "./Ceiling";
import { CommandScope, Commands, STOP, seconds, useCount, type Command } from "./commands";
import { MORNING, SAM } from "./data";
import { Check } from "./Thread";
import { DotHorizon } from "./VoiceForms";

/** The field colour for each state: flat, contextual, never a gradient. */
const FIELD: Record<CeilingScreen, string> = {
  rest: "#111112",
  listening: "#23130e",
  working: "#121416",
  readback: "#131314",
  yourTurn: "#131314",
  notSure: "#261113",
  sending: "#131314",
  delivered: "#0e1713",
  failed: "#261113",
  morning: "#161a1e",
  crossCheck: "#11151d",
  payment: "#131314",
  changing: "#121416",
  changed: "#131314",
  notAYes: "#151515",
};

function Caption({ who = "VOICE", line, big, sub }: { who?: string; line: React.ReactNode; big?: boolean; sub?: string }) {
  return (
    <div className="vc-caption">
      <span className="vc-who">{who}</span>
      <h1 className={big ? "vc-line is-big" : "vc-line"}>{line}</h1>
      {sub ? <p className="vc-sub">{sub}</p> : null}
    </div>
  );
}

function Slip({ seal, children, returned, stamp }: { seal?: "open" | "sealed"; children: React.ReactNode; returned?: boolean; stamp?: string }) {
  const count = useCount();
  return (
    <div className="vc-slip">
      {returned || stamp ? <span className="vc-stamp-returned">{stamp ?? "Returned"}</span> : null}
      {children}
      {seal ? (
        <div className={seal === "open" ? "vc-seal is-open" : "vc-seal is-sealed"}>
          {seal === "sealed" ? (
            <svg viewBox="0 0 112 112" aria-hidden="true">
              <circle cx="56" cy="56" r="52" fill="none" stroke="rgba(31,25,21,0.15)" strokeWidth="5" />
              <circle cx="56" cy="56" r="52" fill="none" stroke="#8e2620" strokeWidth="5" strokeLinecap="round" pathLength={5} strokeDasharray={`${count} 5`} transform="rotate(-90 56 56)" />
            </svg>
          ) : null}
          <b>{seal === "sealed" ? "B" : "Your seal"}</b>
        </div>
      ) : null}
    </div>
  );
}

function ReplySlip({ seal, reading, changed, version, stamp, compact }: { seal?: "open" | "sealed"; reading?: boolean; changed?: boolean; version?: string; stamp?: string; compact?: boolean }) {
  return (
    <Slip seal={seal} stamp={stamp}>
      <div className="vc-slip-row"><span className="vc-slip-k">To</span><span className="vc-slip-v">{SAM.name}{version ? <span className="vc-ver">{version}</span> : null}</span></div>
      {compact ? (
        <div className="vc-slip-row"><span className="vc-slip-k">Says</span><span className="vc-slip-v">“{changed ? "Tuesday works. Let’s meet at 11 in my office." : SAM.body}” and the rest, as read to you</span></div>
      ) : (
      <div className="vc-slip-row">
        <span className="vc-slip-k">Says</span>
        {reading ? (
          <div className="vc-slip-q">
            <p>{SAM.greeting}</p>
            <p><span className="vc-now">Tuesday works. Let’s meet</span> <span className="vc-later">at 10 in my office.</span></p>
            <p className="vc-later">{SAM.attachLine}</p>
            <p className="vc-later">{SAM.signoff}</p>
          </div>
        ) : (
          <div className="vc-slip-q">
            <p>{SAM.greeting}</p>
            {changed ? (
              <p>{SAM.bodyChanged[0]}<del>{SAM.bodyChanged[1]}</del><ins>{SAM.bodyChanged[2]}</ins>{SAM.bodyChanged[3]}</p>
            ) : (
              <p>{SAM.body}</p>
            )}
            <p>{SAM.attachLine}</p>
            <p>{SAM.signoff}</p>
          </div>
        )}
      </div>
      )}
      <div className="vc-slip-row"><span className="vc-slip-k">With</span><span className="vc-slip-v">{SAM.attachment}</span></div>
      <div className="vc-slip-row"><span className="vc-slip-k">Files to</span><span className="vc-slip-v">{SAM.folder}</span></div>
    </Slip>
  );
}

/** C · Envoy. Same states, props and behaviour as A and B; VOICE as a presence in the room. */
export function CeilingC({ screen, count = 30, onCommand }: { screen: CeilingScreen; count?: number; onCommand?: (c: Command) => void }) {
  return (
    <CommandScope count={count} onCommand={onCommand}>
      <ScreenC screen={screen} />
    </CommandScope>
  );
}

function ScreenC({ screen }: { screen: CeilingScreen }) {
  const count = useCount();
  const frame = (top: JSX.Element, stage: React.ReactNode, after?: React.ReactNode) => (
    <div className="vx vx-c vx-ceil" style={{ background: FIELD[screen] }}>
      {top}
      <div className="vc-stage">{stage}</div>
      {after}
    </div>
  );

  switch (screen) {
    case "rest":
      return frame(
        <Top right="" />,
        <>
          <div className="vc-lamp vc-horizon is-quiet"><DotHorizon width={640} height={150} quiet /></div>
          <Caption line="Nothing needs you." sub="Say “VOICE” when you want me." />
        </>,
      );
    case "listening":
      return frame(
        <Top label="Listening" mark="ring" right={STOP} />,
        <>
          <div className="vc-lamp vc-horizon"><DotHorizon width={900} height={220} /></div>
          <Caption who="Brent" big line={<>Reply to Sam. Tuesday works. Send him the signed letter <span className="vc-tentative">and file it…</span></>} />
        </>,
      );
    case "working":
      return frame(
        <Top label="Working, about 5 seconds" right={STOP} />,
        <>
          <div className="vc-lamp vc-horizon "><DotHorizon width={640} height={150} phase="think" /></div>
          <Caption big line={`Writing to ${SAM.name}.`} sub="I found his email from yesterday and the signed letter. “Tuesday” means Tuesday, December 22." />
        </>,
      );
    case "readback":
      return frame(
        <Top label="Reading to you" right={STOP} />,
        <>
          <ReplySlip reading />
          <Caption line="Tuesday works. Let’s meet…" />
        </>,
      );
    case "yourTurn":
      return frame(
        <Top label="Your turn" mark="diamond" />,
        <ReplySlip seal="open" />,
        <Commands align="center" items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Say it to seal it. Anyone can pause." />,
      );
    case "notSure":
      return frame(
        <Top label="Not sure it was you" mark="negative" />,
        <Caption big line="I heard “yes”. Was that you, Brent?" sub="Another voice is in the room, so the slip stays unsealed. Brent can confirm by looking at his iPhone (Face ID) or with his unlocked Watch." />,
        <Commands align="center" items={[{ word: "Send it", primary: true }, { word: "Cancel" }]} hint="Only Brent’s voice or Watch can seal it." />,
      );
    case "sending":
      return frame(
        <Top label={`Sending in ${seconds(count)}`} right={STOP} />,
        <>
          <ReplySlip seal="sealed" compact />
          <Caption line="Sealed. I heard you say “send it”." />
        </>,
        <Commands align="center" items={[{ word: "Stop" }]} hint="Say “stop” or tap it, and nothing leaves." />,
      );
    case "delivered":
      return frame(
        <Top label="Done" mark="ink" />,
        <>
          <div className="vc-lamp vc-horizon"><DotHorizon width={640} height={150} phase="done" /></div>
          <Caption big line="Delivered to Sam." sub={`Filed in ${SAM.folder}. I’ll tell you when he replies.`} />
          <div className="vc-stamps">
            <div className="vc-stamp"><i><Check size={30} /></i><b>Sent</b><span>9:41</span></div>
            <div className="vc-stamp"><i><Check size={30} /></i><b>Delivered</b><span>Sam’s mail service</span></div>
            <div className="vc-stamp"><i><Check size={30} /></i><b>Filed</b><span>Correspondence</span></div>
            <div className="vc-stamp is-unknown"><i>?</i><b>Opened</b><span>Email doesn’t report this</span></div>
          </div>
        </>,
      );
    case "failed":
      return frame(
        <Top label="Didn’t reach Sam" mark="negative" />,
        <>
          <Slip returned>
            <div className="vc-slip-row"><span className="vc-slip-k">To</span><span className="vc-slip-v">{SAM.name}</span></div>
            <div className="vc-slip-row"><span className="vc-slip-k">With</span><span className="vc-slip-v">Signed letter, 28 MB. Sam’s mail service accepts 20 MB.</span></div>
          </Slip>
          <Caption line="It came back. Nothing reached Sam and nothing was filed." sub="I can send a view-only link to the letter instead; only that line changes." />
        </>,
        <Commands align="center" items={[{ word: "Send a link instead", primary: true }, { word: "Leave it" }]} />,
      );
    case "morning":
      return frame(
        <Top label={`Good morning · ${MORNING.mood}`} right={MORNING.date} />,
        <>
          <Caption big line="Two decisions for you." sub={`Physio at 9:30, board prep with Sam at 11, Dr. Patel at 2. ${MORNING.canWait.length} things can wait.`} />
          <div className="vc-pair">
            {MORNING.decisions.map((d) => (
              <div className="vc-card" key={d.name}>
                <span className="vx-avatar" style={{ background: "#d9d6cf", color: "#1f1915" }}>{d.initials}</span>
                <b>{d.name}</b>
                <span>{d.what}</span>
                <em>Say “{d.say}”</em>
              </div>
            ))}
          </div>
        </>,
      );

    case "changing":
      return frame(
        <Top label="Changing only the time" right={STOP} />,
        <>
          <div className="vc-lamp vc-horizon "><DotHorizon width={640} height={150} phase="think" /></div>
          <Caption big line="Changing the time. Everything else stays as it is." sub="You said “change the meeting time to 11”." />
        </>,
      );

    case "changed":
      return frame(
        <Top label="Changed. Your turn again" mark="diamond" />,
        <ReplySlip seal="open" changed version="Version 2 · needs a new yes" />,
        <Commands align="center" items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Only the time changed, so it needs your seal again." />,
      );

    case "notAYes":
      return frame(
        <Top label="Nothing sent, draft kept" mark="ring" />,
        <>
          <ReplySlip changed compact stamp="Draft kept" version="Version 2 · not sent" />
          <Caption line="I heard “maybe later”. That isn’t a yes, so nothing is sent." />
        </>,
        <Commands align="center" items={[{ word: "Send it", primary: true }, { word: "Ask me at noon" }, { word: "Cancel" }]} />,
      );

    case "crossCheck":
      return frame(
        <Top label="Cross-check done" right="Wed, Dec 16 · 7:52" />,
        <>
          <div className="vc-venn">
            <div className="vc-disc is-claude"><b>Claude</b><span>Notice: 90 days for you</span></div>
            <div className="vc-disc is-gemini"><b>Gemini</b><span>Notice: 60 days for Northwind</span></div>
            <div className="vc-overlap"><b>Both</b><span>$4,500 a month</span><span>Company verified</span></div>
          </div>
          <Caption line="Safe to sign, after one question." sub="Both assumed Sales tax is excluded, and Schedule 2 isn’t attached. Shall I ask Sam?" />
        </>,
        <Commands align="center" items={[{ word: "Ask Sam", primary: true }, { word: "Not now" }]} />,
      );
    case "payment":
      return frame(
        <Top label="Your turn, payment" mark="diamond" right="Wed, Dec 16 · 9:52" />,
        <>
          <Slip>
            <div className="vc-slip-row"><span className="vc-slip-k">Pay</span><div className="vc-slip-q"><p>$2,400 to Kestrel Building Services</p></div></div>
            <div className="vc-slip-row"><span className="vc-slip-k">From</span><span className="vc-slip-v">Business checking ending 4410</span></div>
            <div className="vc-slip-row"><span className="vc-slip-k">For</span><span className="vc-slip-v">Invoice 2291, same bank details as the last 3 payments</span></div>
          </Slip>
          <div className="vc-keys">
            <span className="vc-key"><i><Check size={22} /></i>Recognised · not proof on its own</span>
            <span className="vc-key"><i className="is-wait" />Checked by Face ID or your unlocked Watch · then say “pay it”</span>
          </div>
        </>,
        <Commands align="center" items={[{ word: "Stop" }]} hint="Nothing is paid until it’s checked and you say “pay it”." />,
      );
    default:
      return frame(<Top />, null);
  }
}
