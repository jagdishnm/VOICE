import type { CSSProperties } from "react";
import { DIRECTIONS, DirectionCard } from "./Directions";

export default function DirBBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return <DirectionCard d={DIRECTIONS.B} className={className} style={style} />;
}
