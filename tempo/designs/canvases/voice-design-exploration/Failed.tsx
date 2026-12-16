import type { CSSProperties } from "react";
import { Ceiling } from "../../../../src/voice/Ceiling";

export default function FailedBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Ceiling screen="failed" />
    </div>
  );
}
