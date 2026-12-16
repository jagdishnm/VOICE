import type { CSSProperties } from "react";
import { Ceiling } from "../../../../src/voice/Ceiling";

export default function ListeningBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Ceiling screen="listening" />
    </div>
  );
}
