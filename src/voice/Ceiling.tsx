import "./voice.css";
import { Check, ThreadCross, ThreadDay, ThreadJourney } from "./Thread";
import { Terrain } from "./VoiceForms";
import { MORNING, SAM } from "./data";
import { CommandScope, Commands, STOP, seconds, useCount, type Command } from "./commands";
export type { Command } from "./commands";

/** Every state the ceiling screen can be in. Sample content only. */
export type CeilingScreen =
  | "rest"
  | "listening"
  | "working"
  | "readback"
  | "yourTurn"
  | "notSure"
  | "sending"
  | "delivered"
  | "morning"
  | "crossCheck"
  | "payment"
  | "failed"
  | "changing"
  | "changed"
  | "notAYes";



export type Mark = "dot" | "ring" | "diamond" | "negative" | "ink";

export function Top({ label, mark = "dot", right = "Tue, Dec 15 · 9:41" }: { label?: string; mark?: Mark; right?: string }) {
  return (
    <header className="vx-top">
      <div className="vx-state" role="status">
        {label ? <span className={mark === "dot" ? "vx-mark" : `vx-mark is-${mark}`} /> : null}
        {label}
      </div>
      <div className="vx-top-r">{right}</div>
    </header>
  );
}

function Facts() {
  return (
    <div className="vx-facts">
      <span>
        Attached <b>{SAM.attachment}</b>
      </span>
      <span>
        Files to <b>{SAM.folder}</b>
      </span>
    </div>
  );
}

/**
 * The ceiling screen. `count` drives the live stop window; `onCommand` receives taps
 * (voice arrives through the same path in the real product).
 */
export function Ceiling({ screen, count = 30, onCommand }: { screen: CeilingScreen; count?: number; onCommand?: (c: Command) => void }) {
  return (
    <CommandScope count={count} onCommand={onCommand}>
      <Screen screen={screen} />
    </CommandScope>
  );
}

function Screen({ screen }: { screen: CeilingScreen }) {
  const count = useCount();
  switch (screen) {
    case "rest":
      return (
        <div className="vx vx-ceil">
          <Top right="" />
          <div className="vx-main vx-rest">
            <p className="vx-rest-time">9:41</p>
            <h1 className="vx-body" style={{ fontWeight: 400 }}>Nothing needs you. Say “VOICE” when you want me.</h1>
          </div>
          <div className="vx-ember" style={{ alignSelf: "center" }} />
        </div>
      );

    case "listening":
      return (
        <div className="vx vx-ceil">
          <Top label="Listening" mark="ring" right={STOP} />
          <div className="vx-main">
            <h1 className="vx-spoken">
              Reply to Sam. Tuesday works. Send him the signed letter <span className="vx-later">and file it…</span>
            </h1>
            <Terrain />
          </div>
        </div>
      );

    case "working":
      return (
        <div className="vx vx-ceil">
          <Top label="Working, about 5 seconds" right={STOP} />
          <div className="vx-main">
            <h1 className="vx-hero">Writing to {SAM.name}.</h1>
            <p className="vx-body">He asked yesterday to move your call to next week. “Tuesday” means Tuesday, December 22.</p>
            <Terrain phase="think" height={120} />
          </div>
          <ThreadJourney
            stops={[
              { label: "Found his email", sub: "Yesterday, 4:12 pm", state: "done" },
              { label: "Found the letter", sub: "Drive, Northwind folder", state: "done" },
              { label: "Writing", sub: "In your words", state: "active" },
              { label: "Read it to you", state: "pending" },
            ]}
          />
        </div>
      );

    case "readback":
      return (
        <div className="vx vx-ceil">
          <Top label="Reading to you" right={STOP} />
          <div className="vx-main">
            <h1 className="vx-body">Your reply to {SAM.name}</h1>
            <div className="vx-letter">
              <p>{SAM.greeting}</p>
              <p>
                <span className="vx-now">Tuesday works. Let’s me</span>
                <span className="vx-now-rest">et at 10 in my office.</span>
              </p>
              <p className="vx-later">{SAM.attachLine}</p>
              <p className="vx-later">{SAM.signoff}</p>
            </div>
            <Facts />
          </div>
        </div>
      );

    case "yourTurn":
      return (
        <div className="vx vx-ceil">
          <Top label="Your turn" mark="diamond" />
          <div className="vx-main">
            <p className="vx-body">To {SAM.name}</p>
            <div className="vx-letter is-m">
              <p>{SAM.greeting}</p>
              <p>
                {SAM.body} {SAM.attachLine}
              </p>
              <p>{SAM.signoff}</p>
            </div>
            <Facts />
          </div>
          <Commands items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Say it to send. Anyone can pause." />
        </div>
      );

    case "notSure":
      return (
        <div className="vx vx-ceil">
          <Top label="Not sure it was you" mark="negative" />
          <div className="vx-main">
            <h1 className="vx-hero">I heard “yes”. Was that you, Brent?</h1>
            <p className="vx-body">Another voice is in the room, so nothing has been sent. Brent can confirm by looking at his iPhone (Face ID) or with his unlocked Watch.</p>
          </div>
          <Commands items={[{ word: "Send it", primary: true }, { word: "Cancel" }]} hint="Only Brent’s voice or Watch can send. Anyone can pause." />
        </div>
      );

    case "sending":
      return (
        <div className="vx vx-ceil">
          <Top label={`Sending in ${seconds(count)}`} right={STOP} />
          <div className="vx-main">
            <h1 className="vx-hero">Sending to Sam.</h1>
            <p className="vx-body">I heard you say “send it”. Say “stop”, or tap Stop, and nothing leaves.</p>
          </div>
          <p className="vx-count" aria-hidden="true">{count}</p>
          <ThreadJourney
            stops={[
              { label: "Approved", sub: "By Brent, 9:41", state: "done" },
              { label: "Sent", sub: `In ${seconds(count)}`, state: "active" },
              { label: "Delivered", state: "pending" },
              { label: "Read", state: "pending" },
            ]}
          />
          <Commands items={[{ word: "Stop" }]} hint="Nothing has left yet." align="end" />
        </div>
      );

    case "delivered":
      return (
        <div className="vx vx-ceil">
          <Top label="Done" mark="ink" />
          <div className="vx-main">
            <h1 className="vx-hero">Delivered to Sam.</h1>
            <p className="vx-body">Filed in {SAM.folder}. I’ll tell you when he replies.</p>
            <Terrain phase="done" height={100} />
          </div>
          <ThreadJourney
            stops={[
              { label: "You", sub: "Approved, 9:41", state: "done" },
              { label: "Sent", sub: "Confirmed by your mail service", state: "done" },
              { label: "Delivered", sub: "Sam’s mail service accepted it", state: "done" },
              { label: "Opened", sub: "Email doesn’t report this", state: "unknown" },
            ]}
          />
        </div>
      );

    case "morning":
      return (
        <div className="vx vx-ceil">
          <Top label={`Good morning · ${MORNING.mood}`} right={MORNING.date} />
          <div className="vx-main">
            <h1 className="vx-hero">Two decisions for you.</h1>
            <div className="vx-needs">
              {MORNING.decisions.map((d) => (
                <div className="vx-need" key={d.name} style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
                  <span className="vx-avatar">{d.initials}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                    <p className="vx-need-t">{d.name}</p>
                    <p className="vx-need-s" style={{ marginTop: 0 }}>{d.what}</p>
                    <span className="vx-need-k">Say “{d.say}”</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="vx-meta">Can wait: {MORNING.canWait.map((c) => `${c.what} (${c.when.toLowerCase()})`).join(" · ")}</p>
          </div>
          <ThreadDay now={8.25} start={8} end={18} events={MORNING.today.map((e) => ({ h: e.h, label: e.t, sub: e.what }))} />
        </div>
      );

    case "crossCheck":
      return (
        <div className="vx vx-ceil">
          <Top label="Cross-check done" right="Wed, Dec 16 · 7:52" />
          <div className="vx-main">
            <h1 className="vx-hero">Safe to sign, after one question.</h1>
            <p className="vx-body">Claude and Gemini read the Northwind letter separately. Shall I ask Sam about Sales tax and Schedule 2 first?</p>
          </div>
          <ThreadCross />
          <Commands items={[{ word: "Ask Sam", primary: true }, { word: "Not now" }]} />
        </div>
      );

    case "payment":
      return (
        <div className="vx vx-ceil">
          <Top label="Your turn, payment" mark="diamond" right="Wed, Dec 16 · 9:52" />
          <div className="vx-main">
            <h1 className="vx-hero">Pay $2,400 to Kestrel?</h1>
            <p className="vx-body">Invoice 2291, from your business checking account ending 4410, to the same bank details as the last three payments.</p>
          </div>
          <div className="vx-keys">
            <div className="vx-key">
              <span className="vx-key-mark is-done" aria-label="Done">
                <Check size={24} />
              </span>
              <div>
                <p className="vx-key-t">Recognised · not proof</p>
                <p className="vx-key-s">It sounded like Brent. A voice alone never pays.</p>
              </div>
            </div>
            <div className="vx-key">
              <span className="vx-key-mark is-wait" />
              <div>
                <p className="vx-key-t">Checked, then your yes</p>
                <p className="vx-key-s">Face ID or your unlocked Watch checks it’s you, then say “pay it”. If neither can check, nothing is paid.</p>
              </div>
            </div>
          </div>
          <Commands items={[{ word: "Stop" }]} hint="Nothing is paid until it’s checked and you say “pay it”." />
        </div>
      );

    case "changing":
      return (
        <div className="vx vx-ceil">
          <Top label="Changing only the time" right={STOP} />
          <div className="vx-main">
            <h1 className="vx-hero">Changing 10 to 11, nothing else.</h1>
            <p className="vx-body">You said “change the meeting time to 11”. Everything else in your reply stays as it is.</p>
          </div>
          <ThreadJourney
            stops={[
              { label: "Heard you", sub: "“Change the time to 11”", state: "done" },
              { label: "Found the time", sub: "In your reply", state: "done" },
              { label: "Changing it", sub: "10 to 11, nothing else", state: "active" },
              { label: "Read back the change", state: "pending" },
            ]}
          />
        </div>
      );

    case "changed":
      return (
        <div className="vx vx-ceil">
          <Top label="Changed. Your turn again" mark="diamond" />
          <div className="vx-main">
            <div className="vx-versions">
              <span className="vx-version">Version 1 · never sent</span>
              <span className="vx-version is-current">Version 2 · needs a new yes</span>
            </div>
            <div className="vx-letter is-m">
              <p>{SAM.greeting}</p>
              <p>
                {SAM.bodyChanged[0]}
                <del>{SAM.bodyChanged[1]}</del>
                <ins>{SAM.bodyChanged[2]}</ins>
                {SAM.bodyChanged[3]} {SAM.attachLine}
              </p>
              <p>{SAM.signoff}</p>
            </div>
            <Facts />
          </div>
          <Commands items={[{ word: "Send it", primary: true }, { word: "Change" }, { word: "Cancel" }]} hint="Only the time changed, so I need your yes again." />
        </div>
      );

    case "notAYes":
      return (
        <div className="vx vx-ceil">
          <Top label="Nothing sent, draft kept" mark="ring" />
          <div className="vx-main">
            <h1 className="vx-hero">“Maybe later” isn’t a yes.</h1>
            <p className="vx-body">So nothing is sent. Version 2 of your reply to Sam is kept as a draft, exactly as you left it.</p>
            <div className="vx-versions">
              <span className="vx-version">Version 1 · never sent</span>
              <span className="vx-version is-current">Version 2 · not sent, kept as a draft</span>
            </div>
          </div>
          <Commands items={[{ word: "Send it", primary: true }, { word: "Ask me at noon" }, { word: "Cancel" }]} />
        </div>
      );

    case "failed":
      return (
        <div className="vx vx-ceil">
          <Top label="Didn’t reach Sam" mark="negative" />
          <div className="vx-main">
            <h1 className="vx-hero">Sam didn’t get it.</h1>
            <p className="vx-body">His mail service turned the 28 MB letter away; it accepts 20 MB. Nothing was delivered or filed. I can send a view-only link instead, and nothing else changes.</p>
          </div>
          <ThreadJourney
            stops={[
              { label: "Approved", sub: "By Brent, 9:41", state: "done" },
              { label: "Sent", sub: "9:41", state: "done" },
              { label: "Delivered", sub: "Rejected: file too large", state: "fail" },
              { label: "Read", sub: "Not possible", state: "pending" },
            ]}
          />
          <Commands items={[{ word: "Send a link instead", primary: true }, { word: "Leave it" }]} />
        </div>
      );
  }
}
