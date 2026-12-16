import { useCallback, useEffect, useRef, useState } from "react";
import { Ceiling, type CeilingScreen, type Command } from "./voice/Ceiling";
import { CeilingB } from "./voice/CeilingB";
import { CeilingC } from "./voice/CeilingC";

const DIRECTIONS = { a: Ceiling, b: CeilingB, c: CeilingC };

const GALLERY: CeilingScreen[] = ["rest", "listening", "working", "readback", "yourTurn", "changing", "changed", "notAYes", "notSure", "sending", "delivered", "failed", "morning", "crossCheck", "payment"];

/** How long VOICE spends in each automatic step of the Sam flow (ms). */
const AUTO: Partial<Record<CeilingScreen, [number, CeilingScreen]>> = {
  rest: [2200, "listening"],
  listening: [3200, "working"],
  working: [2600, "readback"],
  readback: [4200, "yourTurn"],
  changing: [3000, "changed"],
};

function useScale() {
  const fit = () => Math.min(window.innerWidth / 1440, window.innerHeight / 900);
  const [scale, setScale] = useState(fit);
  useEffect(() => {
    const on = () => setScale(fit());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return scale;
}

/**
 * The Sam flow as a working demo at ceiling size. It runs by itself, waits at "Your turn",
 * counts the stop window down live, and reports honestly. Keyboard stands in for voice:
 * Enter = "send it", Escape = "stop" / "cancel", F = simulate a rejected delivery, R = restart.
 * ?all shows every state for review; ?screen=<name> pins one; ?dir=a|b|c picks the direction.
 */
export default function App() {
  const scale = useScale();
  const params = new URLSearchParams(window.location.search);
  const pinned = params.get("screen") as CeilingScreen | null;
  const View = DIRECTIONS[(params.get("dir") ?? "a").toLowerCase() as keyof typeof DIRECTIONS] ?? Ceiling;
  const [screen, setScreen] = useState<CeilingScreen>(pinned ?? "rest");
  const [count, setCount] = useState(5);
  const failNext = useRef(false);

  // Automatic steps
  useEffect(() => {
    if (pinned) return;
    const step = AUTO[screen];
    if (!step) return;
    const t = window.setTimeout(() => setScreen(step[1]), step[0]);
    return () => window.clearTimeout(t);
  }, [screen, pinned]);

  // The stop window counts down for real, then the result is reported honestly.
  useEffect(() => {
    if (pinned || screen !== "sending") return;
    if (count === 0) {
      setScreen(failNext.current ? "failed" : "delivered");
      failNext.current = false;
      return;
    }
    const t = window.setTimeout(() => setCount((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [screen, count, pinned]);

  const onCommand = useCallback((c: Command) => {
    switch (c) {
      case "Send it":
      case "Send a link instead":
        setCount(5);
        setScreen("sending");
        break;
      case "Stop":
        setScreen("yourTurn");
        break;
      case "Change":
        setScreen("changing");
        break;
      case "Ask me at noon":
        setScreen("rest");
        break;
      case "Cancel":
      case "Leave it":
      case "Not now":
        setScreen("rest");
        break;
      default:
        break;
    }
  }, []);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (screen === "yourTurn" || screen === "notSure" || screen === "changed" || screen === "notAYes")) onCommand("Send it");
      if (e.key.toLowerCase() === "c" && (screen === "yourTurn" || screen === "changed")) onCommand("Change");
      if (e.key.toLowerCase() === "m" && (screen === "yourTurn" || screen === "changed")) setScreen("notAYes");
      if (e.key === "Enter" && screen === "failed") onCommand("Send a link instead");
      if (e.key === "Escape") onCommand(screen === "sending" ? "Stop" : "Cancel");
      if (e.key.toLowerCase() === "f") failNext.current = true;
      if (e.key.toLowerCase() === "r") setScreen("rest");
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [screen, onCommand]);

  const frame = (s: CeilingScreen, key?: string) => (
    <div key={key ?? s} style={{ width: 1440 * scale, height: 900 * scale, overflow: "hidden" }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}>
        <View key={s} screen={s} count={s === "sending" && !params.has("all") ? count : 5} onCommand={onCommand} />
      </div>
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", background: "#0e0d0c", display: "grid", placeItems: "center" }}>
      {params.has("all") ? GALLERY.map((s) => frame(s)) : frame(screen, "live")}
      {params.has("all") || pinned ? null : (
        <p style={{ position: "fixed", left: 16, bottom: 12, margin: 0, font: "500 13px 'Instrument Sans', sans-serif", color: "#97928a" }}>
          Demo keys stand in for Brent’s voice: Enter = “send it” (or “send a link instead”) · C = “change the time to 11” · M = “maybe later” · Esc = “stop” · F = next send fails · R = restart
        </p>
      )}
    </main>
  );
}
