import type { CSSProperties } from "react";
import { Phone } from "../../../../src/voice/Devices";

export default function PhoneApproveBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Phone screen="approve" />
    </div>
  );
}
