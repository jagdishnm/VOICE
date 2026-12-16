import { SAM } from "../data";
import { VoiceMark } from "./Signature";
import "./r5.css";

/* ---------------------------------------------------------------------------------------------
   Round 5 · Signature on iPhone and Apple Watch. Native adaptations, not shrunken ceilings:
   the phone carries the whole letter; the Watch carries one decision. Every approval is also
   possible by voice, and no approval needs a precise gesture or a timed double tap.
---------------------------------------------------------------------------------------------- */

export type PhoneScreen = "lock" | "approve" | "delivered";

export function R5Phone({ screen, scale = 1, look = "signature" }: { screen: PhoneScreen; scale?: number; look?: "signature" | "console" }) {
  return (
    <div className={`r5d-phone${look === "console" ? " r5d-console" : ""}`} style={{ zoom: scale }}>
      <div className="r5d-screen">
        <span className="r5d-island" aria-hidden="true" />
        {screen === "lock" ? (
          <div className="r5d-lock">
            <p className="r5d-date">Tuesday, December 15</p>
            <p className="r5d-time">9:41</p>
            <div className="r5d-note">
              <header>
                <VoiceMark size={22} tick="#ff5c39" />
                <b>voice</b>
                <span>now</span>
              </header>
              <b>Your reply to Sam is ready</b>
              <span>Say “send it”, or open it to read first. Nothing is sent without you.</span>
            </div>
          </div>
        ) : screen === "approve" ? (
          <div className="r5d-approve">
            <p className="r5d-status">
              <i aria-hidden="true" />
              Your turn
            </p>
            <p className="r5d-to">
              To <b>{SAM.name}</b>
            </p>
            <div className="r5d-sheet">
              <p>{SAM.greeting}</p>
              <p>{SAM.body}</p>
              <p>{SAM.attachLine}</p>
              <p>{SAM.signoff}</p>
              <footer>
                <small>Attached</small>
                {SAM.attachment}
              </footer>
            </div>
            <div className="r5d-actions">
              <button type="button" className="is-yes">
                Send it
              </button>
              <div>
                <button type="button">Change</button>
                <button type="button">Cancel</button>
              </div>
              <p>Or say “send it”.</p>
            </div>
          </div>
        ) : (
          <div className="r5d-done">
            <p className="r5d-status is-done">
              <i aria-hidden="true" />
              Done
            </p>
            <h2>Sent and delivered.</h2>
            <ol>
              <li className="is-done">Approved, 9:41</li>
              <li className="is-done">Sent</li>
              <li className="is-done">Delivered to Sam</li>
              <li className="is-unknown">Opened: email can’t tell</li>
            </ol>
            <p>Filed in {SAM.folder}.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export type WatchScreen = "approve" | "wasThatYou" | "delivered";

export function R5Watch({ screen, scale = 1, look = "signature" }: { screen: WatchScreen; scale?: number; look?: "signature" | "console" }) {
  return (
    <div className={`r5d-watch${look === "console" ? " r5d-console" : ""}`} style={{ zoom: scale }}>
      <span className="r5d-crown" aria-hidden="true" />
      <div className={`r5d-wscreen is-${screen}`}>
        {screen === "approve" ? (
          <>
            <small className="is-turn">Your turn</small>
            <b>Send to Sam?</b>
            <span>Reply and signed letter</span>
            <button type="button" className="is-yes">
              Send it
            </button>
            <em>Or say “send it”</em>
          </>
        ) : screen === "wasThatYou" ? (
          <>
            <small className="is-turn">It’s you · Watch unlocked</small>
            <b>Pay Kestrel $2,400?</b>
            <span>Invoice 2291 · checking ending 4410</span>
            <button type="button" className="is-yes">
              Say “pay it”
            </button>
            <em>Watch locked? Look at your iPhone instead</em>
          </>
        ) : (
          <>
            <i className="r5d-tick" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="22" height="22">
                <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
            <b>Delivered to Sam</b>
            <span>Filed. Opened: email can’t tell.</span>
          </>
        )}
      </div>
    </div>
  );
}

export function R5Away({ look = "signature" }: { look?: "signature" | "console" }) {
  return (
    <div className="r5d-pair">
      <R5Phone screen="approve" scale={0.66} look={look} />
      <R5Watch screen="approve" scale={1.2} look={look} />
    </div>
  );
}
