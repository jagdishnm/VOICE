import type { CSSProperties } from "react";
import { CeilingB } from "../../../../src/voice/CeilingB";

export default function BNotSureBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <CeilingB screen="notSure" />
    </div>
  );
}
