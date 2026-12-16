import type { CSSProperties } from "react";
import { DIRECTIONS, DirectionCard } from "./Directions";

export default function DirCBoard({ className, style }: { className?: string; style?: CSSProperties }) {
  return <DirectionCard d={DIRECTIONS.C} className={className} style={style} />;
}
