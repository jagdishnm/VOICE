import type { CSSProperties } from "react";
import { CeilingC } from "../../../../src/voice/CeilingC";

export default function CChangedBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <CeilingC screen="changed" />
    </div>
  );
}
