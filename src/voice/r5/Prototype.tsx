import { useEffect, useState } from "react";
import type { R4Screen } from "../r4/scenes";
import { Signature } from "./Signature";
import "./r5.css";

/* ---------------------------------------------------------------------------------------------
   The core journey, clickable. VOICE listens → understands → prepares → asks → executes → confirms.
   Click a spoken command to simulate Brent saying it. Working and the stop window run on their own.
---------------------------------------------------------------------------------------------- */

const LABEL: Partial<Record<R4Screen, string>> = {
  rest: "Resting",
  listening: "Listens",
  clarify: "Checks a word it isn’t sure of",
  paused: "Paused by someone else; only Brent resumes",
  working: "Understands",
  readback: "Prepares",
  yourTurn: "Asks",
  changing: "Changes only what he said",
  changed: "Asks again: new version",
  notAYes: "Maybe later isn’t a yes",
  sending: "Executes; stoppable while the mail service holds it",
  delivered: "Confirms what is true",
};

const NEXT: Partial<Record<R4Screen, R4Screen>> = {
  rest: "listening",
  listening: "clarify",
  working: "readback",
  readback: "yourTurn",
  changing: "changed",
  sending: "delivered",
  delivered: "rest",
};

const ON: Partial<Record<R4Screen, Record<string, R4Screen>>> = {
  yourTurn: { "Send it": "sending", Change: "changing", Cancel: "notAYes" },
  changed: { "Send it": "sending", Change: "changing", Cancel: "notAYes" },
  notAYes: { "Send it": "sending", "Ask me at noon": "rest", Cancel: "rest" },
  sending: { Stop: "paused" },
  clarify: { Tuesday: "working", Thursday: "working" },
  paused: { "Send it": "sending", Change: "changing", Cancel: "notAYes" },
};

const AUTO: Partial<Record<R4Screen, number>> = { working: 2600, readback: 3200, changing: 2400 };

export function CoreJourney() {
  const [screen, setScreen] = useState<R4Screen>("rest");
  const [history, setHistory] = useState<R4Screen[]>([]);
  const [count, setCount] = useState(30);

  const go = (to: R4Screen) => {
    setHistory((h) => [...h, screen]);
    setScreen(to);
  };

  useEffect(() => {
    const ms = AUTO[screen];
    if (!ms) return;
    const t = window.setTimeout(() => go(NEXT[screen]!), ms);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);

  useEffect(() => {
    if (screen !== "sending") return;
    setCount(30);
    const t = window.setInterval(() => setCount((c) => c - 1), 1000);
    return () => window.clearInterval(t);
  }, [screen]);

  useEffect(() => {
    if (screen === "sending" && count <= 0) go("delivered");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, screen]);

  const next = NEXT[screen];
  const back = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setScreen(prev);
  };

  return (
    <div className="r5p">
      <Signature screen={screen} count={screen === "sending" ? Math.max(count, 0) : undefined} onCommand={(w) => ON[screen]?.[w] && go(ON[screen]![w])} />
      <nav className="r5p-bar" aria-label="Prototype controls">
        <button type="button" onClick={back} disabled={!history.length}>
          Back
        </button>
        <p>
          <b>{LABEL[screen]}</b>
          <span>{ON[screen] ? "Click a spoken command to say it for Brent." : screen === "rest" ? "Click Next to say “VOICE”." : AUTO[screen] ? "Continues on its own." : ""}</span>
        </p>
        <button type="button" onClick={() => { setHistory([]); setScreen("rest"); }}>
          Restart
        </button>
        <button type="button" className="is-next" onClick={() => next && go(next)} disabled={!next || !!ON[screen]}>
          {screen === "rest" ? "Say “VOICE”" : screen === "delivered" ? "Finish" : "Next"}
        </button>
      </nav>
    </div>
  );
}
