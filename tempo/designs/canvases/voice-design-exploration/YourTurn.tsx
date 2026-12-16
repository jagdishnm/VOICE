import type { CSSProperties } from "react";
import { Ceiling } from "../../../../src/voice/Ceiling";

export default function YourTurnBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Ceiling screen="yourTurn" />
    </div>
  );
}
