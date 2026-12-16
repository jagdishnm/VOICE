import type { CSSProperties } from "react";
import { Watch } from "../../../../src/voice/Devices";

export default function WatchApproveBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <Watch screen="approve" />
    </div>
  );
}
