import { SAM } from "../data";
import { Thread, VoiceMark } from "./Signature";
import { ContourHalo, Tide } from "../VoiceForms";

export type Voice = "sig" | "day" | "emb";
/** A tiny silk ribbon for the Watch: a few tapered hairlines, drawn at their own proportions. */
function MiniSilk() {
  const W = 48, H = 18, mid = H / 2;
  const strands = [0, 1, 2, 3, 4].map((k) => {
    let d = "";
    for (let x = 0; x <= W; x += 1) {
      const t = x / W;
      const env = Math.pow(Math.sin(Math.PI * t), 1.6);
      const y = mid + Math.sin(t * Math.PI * 4 + k * 0.7) * env * (7 - k * 0.9);
      d += `${x ? "L" : "M"}${x} ${y.toFixed(2)}`;
    }
    return <path key={k} d={d} style={{ opacity: 1 - k * 0.15 }} />;
  });
  return (
    <svg className="dv-minisilk" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">{strands}</svg>
  );
}

/** Brent's signature: a looped B that trails into VOICE's tick. Drawn at its own proportions. */
function SignMark({ className }: { className?: string }) {
  return (
    <svg className={`dv-signmark ${className ?? ""}`} viewBox="0 0 260 72" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path className="s-ink" d="M 22 60 C 26 42, 30 24, 35 10 C 62 4, 70 25, 41 33 C 80 33, 82 62, 37 59 C 29 58, 25 56, 31 54 C 52 52, 60 40, 70 44 C 78 48, 72 56, 80 55 C 90 54, 94 42, 102 44 C 110 46, 104 56, 114 56 C 124 56, 128 38, 136 40 C 142 42, 138 56, 148 56 C 160 56, 166 30, 172 30 C 176 30, 172 54, 182 54 C 192 54, 200 49, 208 50" />
      <path className="s-tick" d="M 208 50 L 220 60 L 246 20" />
    </svg>
  );
}

/** The approval exactly as each direction draws it on the ceiling, set inside an iOS app frame. */
const TURN_TIDE = ["#3f97d6", "#4fc0b8", "#f0a24a", "#e2668c"];
function ThemedApproval({ voice }: { voice: Voice }) {
  const sig = voice === "sig";
  return (
    <div className={`dv-ta is-${voice}`}>
      <header className="dv-ta-head">
        <span className="dv-ta-turn"><i aria-hidden="true" />Your turn</span>
        <h2>Reply to Sam</h2>
      </header>
      <article className="dv-ta-letter">
        {sig ? (
          <header className="dv-ta-folio">
            <b>Ready for your yes</b>
            <span>Version 1</span>
          </header>
        ) : (
          <header className="dv-ta-to">
            <span className="dv-ta-av">{SAM.initials}</span>
            <span className="dv-ta-who"><small>To</small><b>{SAM.name}</b></span>
            <span className="dv-ta-badge">Waiting for your yes</span>
          </header>
        )}
        {sig ? <p className="dv-ta-sigto">To <b>{SAM.name}</b> · by email</p> : null}
        <div className="dv-ta-body">
          <p>{SAM.greeting}</p>
          <p>{SAM.body}</p>
          <p>{SAM.attachLine}</p>
          <p>{SAM.signoff}</p>
        </div>
        <footer className="dv-ta-meta">
          <span><svg width="12" height="15" viewBox="0 0 12 15" aria-hidden="true"><path d="M1.5 1h6l3 3v9.5a.5.5 0 0 1-.5.5h-8.5a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5zM7.5 1v3h3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>Signed letter, PDF</span>
          <span>Files to Correspondence</span>
        </footer>
      </article>
      <div className="dv-ta-cmds">
        <span className="dv-ta-say">Say</span>
        <button type="button" className="is-yes">“Send it”</button>
        <button type="button">“Change”</button>
        <button type="button">“Cancel”</button>
      </div>
      {sig ? (
        <div className="dv-ov dv-ov-sig" aria-label="Signature overlay: your yes signs it">
          <div className="dv-ov-listen" role="status">
            <Thread state="listen" />
            <span><i aria-hidden="true" />Listening for your yes</span>
          </div>
          <div className="dv-ov-sigline">
            <span className="dv-ov-x" aria-hidden="true">×</span>
            <SignMark />
            <span className="dv-ov-meta">Brent<br />v1 · 9:41</span>
          </div>
          <span className="dv-ov-sigcap">Your yes signs it.</span>
        </div>
      ) : voice === "day" ? (
        <div className="dv-ov dv-ov-dawn" aria-label="Daylight overlay">
          <span className="dv-ov-bloom" aria-hidden="true" />
          <Tide width={300} height={130} phase="listen" colors={TURN_TIDE} />
          <span className="dv-ov-cap">Listening · say “send it”</span>
        </div>
      ) : (
        <div className="dv-ov dv-ov-island" aria-label="Ember live activity">
          <span className="dv-ov-ember"><ContourHalo size={30} rings={7} phase="rest" /></span>
          <span className="dv-ov-txt"><b>VOICE</b><small>Waiting for your yes</small></span>
          <span className="dv-ov-dot" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

/** The direction's own voice object, drawn small inside the VOICE app. */
function VoiceObject({ voice, size = "phone" }: { voice?: Voice; size?: "phone" | "watch" }) {
  if (!voice) return null;
  const w = size === "watch" ? 160 : 300;
  return (
    <span className={`dv-vo is-${voice} is-${size}`} aria-hidden="true">
      {voice === "sig" ? <Thread state="sign" /> : voice === "day" ? <Tide width={size === "watch" ? 200 : w} height={size === "watch" ? 70 : 52} phase="listen" colors={TURN_TIDE} /> : <ContourHalo size={size === "watch" ? 40 : 64} rings={8} phase="rest" />}
    </span>
  );
}
import "./r5.css";
import "./devices.css";

/* ---------------------------------------------------------------------------------------------
   VOICE on iPhone and Apple Watch, built to the hardware.
   iPhone 16 Pro: 402 × 874 pt screen, Dynamic Island 126 × 37 pt, 54 pt status bar, 34 pt home
   indicator area. Apple Watch Series 10, 46 mm: 208 × 248 pt screen, watchOS layout (title top
   left, time top right). System chrome is set in the system face; VOICE's own words in Atkinson
   Hyperlegible Next. Body text is 17 pt+ on iPhone and 16 pt+ on Watch, every target is 44 pt+,
   and every action can also be spoken. No approval needs a precise or timed gesture.
---------------------------------------------------------------------------------------------- */

type Look = "signature" | "console" | "auto" | "ios";
export type PhoneScreen = "lock" | "lockDelivered" | "approve" | "delivered";
export type WatchScreen = "approve" | "wasThatYou" | "check" | "delivered";

function StatusBar() {
  return (
    <div className="dv-status" aria-hidden="true">
      <span className="dv-status-time">9:41</span>
      <span className="dv-status-icons">
        <svg width="18" height="12" viewBox="0 0 18 12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4 10.3 10.3 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Z" />
          <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8a7 7 0 0 0-4.8 1.9L4.4 7A5.2 5.2 0 0 1 8 5.6Z" />
          <path d="M8 9l2.3-2.4A3.4 3.4 0 0 0 8 7.2c-.9 0-1.7.3-2.3.9L8 10.5V9Z" />
        </svg>
        <span className="dv-batt">
          <i />
        </span>
      </span>
    </div>
  );
}

function AppIcon({ look }: { look: Look }) {
  return (
    <span className="dv-appicon" aria-hidden="true">
      <VoiceMark size={22} tick={look === "console" ? "#5b9bff" : look === "ios" ? "var(--signal)" : look === "auto" ? "var(--signal)" : "#ff5c39"} />
    </span>
  );
}

export function R5Phone({ screen, scale = 1, look = "signature", voice }: { screen: PhoneScreen; scale?: number; look?: Look; voice?: Voice }) {
  return (
    <div className={`dv-phone is-${look}`} style={{ zoom: scale }} role="img" aria-label={`iPhone 16 Pro showing VOICE, ${screen === "lock" || screen === "lockDelivered" ? "lock screen notification" : screen === "approve" ? "reply waiting for your yes" : "delivered"}`}>
      <span className="dv-btn is-action" aria-hidden="true" />
      <span className="dv-btn is-volup" aria-hidden="true" />
      <span className="dv-btn is-voldown" aria-hidden="true" />
      <span className="dv-btn is-power" aria-hidden="true" />
      <span className="dv-btn is-camera" aria-hidden="true" />
      <div className="dv-glass">
        <div className={`dv-screen is-${screen}`}>
          <StatusBar />
          <span className="dv-island" aria-hidden="true" />
          {screen === "lock" || screen === "lockDelivered" ? (
            <div className="dv-lock">
              <p className="dv-lock-date">Tuesday, December 15</p>
              <p className="dv-lock-time">9:41</p>
              <div className="dv-notif">
                <AppIcon look={look} />
                <div>
                  <header>
                    <b>VOICE</b>
                    <span>now</span>
                  </header>
                  <p className="dv-notif-title">{screen === "lock" ? "Ready for your yes" : "Delivered and filed"}</p>
                  <p>{screen === "lock" ? "Look at your iPhone to read it. Nothing is sent without you." : "Your reply arrived. Look at your iPhone for the details."}</p>
                </div>
              </div>
              <div className="dv-lock-quick" aria-hidden="true">
                <span>
                  <svg width="18" height="24" viewBox="0 0 18 24"><path d="M4 1h10v5l-3 4v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10L4 6V1Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                </span>
                <span>
                  <svg width="24" height="20" viewBox="0 0 24 20"><path d="M3 5h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="11" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                </span>
              </div>
            </div>
          ) : screen === "approve" && voice ? (
            <ThemedApproval voice={voice} />
          ) : screen === "approve" ? (
            <div className="dv-ios">
              <header className="dv-ios-head">
                <span className="dv-ios-kicker">
                  <i aria-hidden="true" />
                  Your turn
                </span>
                <h2>Reply to Sam</h2>
              </header>
              <ul className="dv-ios-group">
                <li>
                  <span>To</span>
                  <b>{SAM.name}</b>
                </li>
                <li>
                  <span>Attached</span>
                  <b>
                    <svg width="12" height="15" viewBox="0 0 12 15" aria-hidden="true"><path d="M1.5 1h6l3 3v9.5a.5.5 0 0 1-.5.5h-8.5a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5zM7.5 1v3h3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
                    Signed letter, PDF
                  </b>
                </li>
              </ul>
              <div className="dv-ios-group dv-ios-msg">
                <p>{SAM.greeting}</p>
                <p>{SAM.body}</p>
                <p>{SAM.attachLine}</p>
                <p>{SAM.signoff}</p>
              </div>
              <p className="dv-ios-foot">Version 1 · files to Correspondence after it sends.</p>
              <div className="dv-ios-actions">
                {voice ? (
                  <div className="dv-ios-voice">
                    <VoiceObject voice={voice} />
                    <span>Listening · say “send it”</span>
                  </div>
                ) : (
                  <span className="dv-ios-listen">
                    <i aria-hidden="true" />
                    Listening · say “send it”
                  </span>
                )}
                {voice === "sig" ? (
                  <div className="dv-sig" aria-hidden="true">
                    <svg className="dv-sigline" viewBox="0 0 280 44" preserveAspectRatio="xMinYMid meet">
                      <path d="M4 32 C 60 30, 120 34, 176 31 C 192 30, 204 27, 208 20 C 212 12, 204 8, 199 13 C 194 19, 200 29, 212 33 L 222 37 L 250 9" />
                    </svg>
                    <span>Your yes signs it</span>
                  </div>
                ) : null}
                <button type="button" className="dv-ios-yes">Send it</button>
                <div className="dv-ios-plain">
                  <button type="button">Change</button>
                  <button type="button">Cancel</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="dv-app">
              <p className="dv-kicker is-done">
                <i aria-hidden="true" />
                Done
              </p>
              <h2 className="dv-title">Sent and delivered.</h2>
              <ol className="dv-steps">
                <li className="is-done">Approved by you, 9:41</li>
                <li className="is-done">Sent · your mail service confirmed</li>
                <li className="is-done">Delivered to Sam</li>
                <li className="is-unknown">Opened · email can’t tell</li>
              </ol>
              <p className="dv-sub">Filed in {SAM.folder}.</p>
            </div>
          )}
          <span className="dv-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function R5Watch({ screen, scale = 1, look = "signature", voice }: { screen: WatchScreen; scale?: number; look?: Look; voice?: Voice }) {
  return (
    <div className={`dv-watch is-${look}`} style={{ zoom: scale }} role="img" aria-label={`Apple Watch Series 10 showing VOICE, ${screen === "approve" ? "send to Sam" : screen === "wasThatYou" ? "payment, waiting for your spoken yes" : screen === "check" ? "payment, waiting to confirm it is Brent" : "delivered"}`}>
      <span className="dv-band is-top" aria-hidden="true" />
      <span className="dv-band is-bottom" aria-hidden="true" />
      <span className="dv-crown" aria-hidden="true" />
      <span className="dv-side" aria-hidden="true" />
      <div className="dv-case">
        <div className={`dv-wscreen is-${screen}`}>
          <header className="dv-wbar">
            <b className={screen === "delivered" ? "is-done" : ""}>
              {voice === "sig" && screen === "approve" ? <MiniSilk /> : null}
              {screen === "approve" ? "Your turn" : screen === "wasThatYou" || screen === "check" ? "Payment" : "Done"}
            </b>
            <span>9:41</span>
          </header>
          {screen === "approve" ? (
            <>
              <h3>Send to Sam?</h3>
              <p className="dv-wplat">“Tuesday works. 10, in my office.”</p>
              <p className="dv-wmeta">+ signed letter, PDF</p>
              <button type="button" className="dv-wyes">
                Send it
              </button>
              {voice ? (
                <div className="dv-wsiri">
                  {voice === "sig" ? <SignMark className="is-watch" /> : <VoiceObject voice={voice} size="watch" />}
                  <small>Say “send it”</small>
                </div>
              ) : (
                <small>Or say “send it”</small>
              )}
            </>
          ) : screen === "check" ? (
            <>
              <h3>Is this you, Brent?</h3>
              <p>Pay Kestrel $2,400</p>
              <p className="dv-wcheck is-wait">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.4 2.2" /></svg>
                Waiting for your Watch
              </p>
              <small className="dv-wfoot">Nothing is paid yet</small>
            </>
          ) : screen === "wasThatYou" ? (
            <>
              <h3>Pay Kestrel $2,400?</h3>
              <p className="dv-wplat">Invoice 2291 · from checking ··4410</p>
              <p className="dv-wcheck">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.3l2.6 2.5L11 4.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                It’s you
              </p>
              <div className="dv-wlisten" role="status">
                <i aria-hidden="true" />
                Say “pay it”
              </div>
            </>
          ) : (
            <>
              <span className="dv-wtick" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3>Delivered to Sam</h3>
              <p>Filed. Opened: email can’t tell.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function R5Away({ look = "signature" }: { look?: Look }) {
  return (
    <div className="r5d-pair">
      <R5Phone screen="approve" scale={0.62} look={look} />
      <R5Watch screen="approve" scale={1.1} look={look} />
    </div>
  );
}
