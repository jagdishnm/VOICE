import type { CSSProperties } from "react";
import { CeilingB } from "../../../../src/voice/CeilingB";

export default function BMorningBriefBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <CeilingB screen="morning" />
    </div>
  );
}
