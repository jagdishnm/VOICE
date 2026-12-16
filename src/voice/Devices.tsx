import "./voice.css";
import { SAM } from "./data";
import { Check, ThreadJourney } from "./Thread";

export type PhoneScreen = "lockYourTurn" | "approve" | "lockDelivered";

export function Phone({ screen }: { screen: PhoneScreen }) {
  if (screen === "approve") {
    return (
      <div className="vx vx-phone">
        <div className="vx-phone-scr">
          <div className="vx-island" />
          <div className="vx-app">
            <p className="vx-app-state">
              <span className="vx-mark is-diamond" />
              Your turn
            </p>
            <p className="vx-app-to">
              To {SAM.name}
            </p>
            <p className="vx-app-letter">{SAM.letter}</p>
            <div className="vx-app-facts">
              <span>
                Attached <b>{SAM.attachment}</b>
              </span>
              <span>
                Files to <b>{SAM.folder}</b>
              </span>
            </div>
            <div className="vx-app-cmds">
              <button className="vx-app-send">Send it</button>
              <div className="vx-app-row">
                <button>Change</button>
                <button>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  const delivered = screen === "lockDelivered";
  return (
    <div className="vx vx-phone">
      <div className="vx-phone-scr">
        <div className="vx-island">
          <i style={delivered ? { background: "#f2f1ee" } : undefined} />
          <span style={{ color: delivered ? "#f2f1ee" : "#f2b33d" }}>{delivered ? "Delivered" : "Your turn"}</span>
        </div>
        <p className="vx-lock-date">Tuesday, December 15</p>
        <p className="vx-lock-time">9:41</p>
        <div className="vx-la">
          <div className="vx-la-h">
            <span>VOICE</span>
            <span>{delivered ? "9:41" : "Needs your yes"}</span>
          </div>
          <p className="vx-la-t">{delivered ? "Delivered to Sam" : `Reply to ${SAM.name}`}</p>
          {delivered ? null : <p className="vx-la-q">“Tuesday works. Let’s meet at 10 in my office.” With the signed letter.</p>}
          <ThreadJourney
            small
            width={305}
            stops={
              delivered
                ? [
                    { label: "Approved", state: "done" },
                    { label: "Sent", state: "done" },
                    { label: "Delivered", state: "done" },
                    { label: "Read", sub: "Unknown", state: "unknown" },
                  ]
                : [
                    { label: "Drafted", state: "done" },
                    { label: "Your yes", state: "active" },
                    { label: "Sent", state: "pending" },
                    { label: "Delivered", state: "pending" },
                  ]
            }
          />
        </div>
        <p className="vx-lock-foot">{delivered ? "I’ll tell you when he replies." : "Say “send it”, or unlock to read it first."}</p>
      </div>
    </div>
  );
}

export type WatchScreen = "approve" | "wasThatYou" | "delivered";

function Ring({ color, filled }: { color: string; filled: number }) {
  return (
    <svg className="vx-ring" viewBox="0 0 190 238" preserveAspectRatio="none" aria-hidden="true">
      <rect x="2" y="2" width="186" height="234" rx="47" stroke="#24221f" />
      <rect x="2" y="2" width="186" height="234" rx="47" pathLength={100} stroke={color} strokeDasharray={`${filled} 100`} />
    </svg>
  );
}

export function Watch({ screen }: { screen: WatchScreen }) {
  return (
    <div className="vx vx-watch">
      <div className="vx-watch-scr">
        {screen === "approve" ? (
          <>
            <Ring color="#f2b33d" filled={50} />
            <span className="vx-watch-k" style={{ color: "#f2b33d" }}>
              Your turn
            </span>
            <p className="vx-watch-t">Send to Sam?</p>
            <p className="vx-watch-s">Reply and signed letter</p>
            <button className="vx-watch-btn">Send it</button>
            <button className="vx-watch-alt">Not now</button>
          </>
        ) : null}
        {screen === "wasThatYou" ? (
          <>
            <Ring color="#e5484d" filled={50} />
            <span className="vx-watch-k" style={{ color: "#e5484d" }}>
              Check
            </span>
            <p className="vx-watch-t">Was that you?</p>
            <p className="vx-watch-s">Someone said “yes”. Unlocked on your wrist, so this is you</p>
            <button className="vx-watch-btn">Say “send it”</button>
            <button className="vx-watch-alt">Don’t send</button>
          </>
        ) : null}
        {screen === "delivered" ? (
          <>
            <Ring color="#f2f1ee" filled={75} />
            <span className="vx-watch-k">Delivered</span>
            <p className="vx-watch-t">Sam has it</p>
            <div className="vx-watch-rows">
              <div>
                <span>Sent</span>
                <Check size={16} />
              </div>
              <div>
                <span>Delivered</span>
                <Check size={16} />
              </div>
              <div style={{ color: "#97928a" }}>
                <span>Read</span>
                <span>Unknown</span>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
