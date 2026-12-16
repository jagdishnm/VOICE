import type { CSSProperties } from "react";
import { Phone } from "../../../../src/voice/Devices";

export default function PhoneLockYourTurnBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Phone screen="lockYourTurn" />
    </div>
  );
}
