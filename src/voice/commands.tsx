import { createContext, useContext, type ReactNode } from "react";

/**
 * Interaction rules shared by every direction, so A, B and C differ in look, never in behaviour:
 *  - Anyone in the room can stop or cancel (tappable buttons).
 *  - Only Brent can approve: on the ceiling, approvals are spoken prompts, never buttons.
 *  - Stop is always reachable while VOICE is mid-action.
 */
export type Command = "Send it" | "Change" | "Cancel" | "Stop" | "Ask Sam" | "Not now" | "Send a link instead" | "Leave it" | "Ask me at noon";
export const APPROVALS: Command[] = ["Send it", "Send a link instead", "Ask Sam"];
export const STOP = "Say “stop” to interrupt";

const OnCommand = createContext<((c: Command) => void) | undefined>(undefined);
const Count = createContext(5);

export function CommandScope({ count = 30, onCommand, children }: { count?: number; onCommand?: (c: Command) => void; children: ReactNode }) {
  return (
    <OnCommand.Provider value={onCommand}>
      <Count.Provider value={count}>{children}</Count.Provider>
    </OnCommand.Provider>
  );
}

/** Seconds left in the stop window. */
export function useCount() {
  return useContext(Count);
}

export function seconds(n: number) {
  return `${n} second${n === 1 ? "" : "s"}`;
}

/** A small voice mark: this word is said, not pressed. */
export function SayMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="vx-say-mark">
      <path d="M5 10v6M10 6v14M15 9v8M20 11v4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Commands({ items, hint, align = "start" }: { items: { word: Command; primary?: boolean }[]; hint?: string; align?: "start" | "end" | "center" }) {
  const onCommand = useContext(OnCommand);
  return (
    <div className={`vx-cmds${align === "end" ? " is-end" : align === "center" ? " is-center" : ""}`}>
      {items.map((c) =>
        APPROVALS.includes(c.word) ? (
          <span key={c.word} className={c.primary ? "vx-cmd is-primary is-spoken" : "vx-cmd is-spoken"} aria-label={`Say “${c.word.toLowerCase()}”`}>
            <small className="vx-say-word">Say</small>“{c.word}”
          </span>
        ) : (
          <button
            key={c.word}
            className={c.primary ? "vx-cmd is-primary" : "vx-cmd"}
            onClick={(e) => {
              e.stopPropagation();
              onCommand?.(c.word);
            }}
          >
            {c.word}
          </button>
        ),
      )}
      <p className="vx-cmds-say">{hint ?? (items.some((c) => APPROVALS.includes(c.word)) ? "Or say it your own way." : "")}</p>
    </div>
  );
}
