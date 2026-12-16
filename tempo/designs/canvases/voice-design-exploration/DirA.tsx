import type { CSSProperties } from "react";
import { DIRECTIONS, DirectionCard } from "./Directions";

export default function DirABoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return <DirectionCard d={DIRECTIONS.A} className={className} style={style} />;
}
