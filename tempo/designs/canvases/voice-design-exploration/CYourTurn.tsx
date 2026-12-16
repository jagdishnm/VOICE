import type { CSSProperties } from "react";
import { CeilingC } from "../../../../src/voice/CeilingC";

export default function CYourTurnBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <CeilingC screen="yourTurn" />
    </div>
  );
}
