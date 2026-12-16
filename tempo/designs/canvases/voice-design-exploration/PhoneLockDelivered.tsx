import type { CSSProperties } from "react";
import { Phone } from "../../../../src/voice/Devices";

export default function PhoneLockDeliveredBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Phone screen="lockDelivered" />
    </div>
  );
}
