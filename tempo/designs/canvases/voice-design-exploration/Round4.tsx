import type { CSSProperties } from "react";
import { Console, Daylight, Ember } from "../../../../src/voice/r4/Looks";
import { DirectionCard, type DirectionInfo } from "./Directions";

type P = { className?: string; style?: CSSProperties };

// Round 4 · the team's three visual languages (warm, console, daylight), pushed further. Same scenes and rules as rounds 1-3.
export const R4: Record<"A" | "B" | "C", DirectionInfo> = {
  A: { letter: "A", name: "Ember", recommended: true, idea: "A warm room and one glowing ember that is VOICE. The left column is its subtitle in large type; the thing being decided sits on a dark card beside it.", unique: "Time to stop is the light itself: during the 5-second window the ring around the ember drains. Listening and changing take the whole room, with Brent's words at 80px.", inspiration: "The team's warm explorations (screens 20 to 29), Apple Music lyrics and Headspace's single calm presence.", tradeoff: "The most human and the calmest. Two columns hold less than B, so long documents scroll on the card." },
  B: { letter: "B", name: "Console", idea: "Brent's day as a queue VOICE works through, the current task as a rail of stops, and a voice bar that always carries what VOICE is saying.", unique: "The queue is spoken: say “next” or a name to move. The sidebar and the rail share one set of status shapes, so a glance across the room reads both.", inspiration: "The team's console explorations (screens 10 to 19), Linear's status shapes and Spotify's now-playing bar.", tradeoff: "The clearest for many jobs at once; the most like software, and the densest to read lying down." },
  C: { letter: "C", name: "Daylight", idea: "Morning light, real paper and an iridescent presence. The orb sits above the work; the letter is a sheet you could pick up.", unique: "The orb's colour is the status: sky blue listening, amber working, rose your turn, green done, red failed. Versions are stacked paper, Version 1 fanned out behind Version 2.", inspiration: "The team's daylight explorations (screens 1 to 9 and 30), Siri's glow and Apple Notes' paper.", tradeoff: "The friendliest for daytime and for family in the room; least suited to a dark bedroom at night." },
};

export function R4DirA({ className, style }: P) { return <DirectionCard d={R4.A} className={className} style={style} />; }
export function R4ARest({ className, style }: P) { return <div className={className} style={style}><Ember screen="rest" /></div>; }
export function R4AListening({ className, style }: P) { return <div className={className} style={style}><Ember screen="listening" /></div>; }
export function R4AWorking({ className, style }: P) { return <div className={className} style={style}><Ember screen="working" /></div>; }
export function R4AReadback({ className, style }: P) { return <div className={className} style={style}><Ember screen="readback" /></div>; }
export function R4AYourTurn({ className, style }: P) { return <div className={className} style={style}><Ember screen="yourTurn" /></div>; }
export function R4AChanging({ className, style }: P) { return <div className={className} style={style}><Ember screen="changing" /></div>; }
export function R4AChanged({ className, style }: P) { return <div className={className} style={style}><Ember screen="changed" /></div>; }
export function R4ANotAYes({ className, style }: P) { return <div className={className} style={style}><Ember screen="notAYes" /></div>; }
export function R4ANotSure({ className, style }: P) { return <div className={className} style={style}><Ember screen="notSure" /></div>; }
export function R4ASending({ className, style }: P) { return <div className={className} style={style}><Ember screen="sending" /></div>; }
export function R4ADelivered({ className, style }: P) { return <div className={className} style={style}><Ember screen="delivered" /></div>; }
export function R4AFailed({ className, style }: P) { return <div className={className} style={style}><Ember screen="failed" /></div>; }
export function R4AMorning({ className, style }: P) { return <div className={className} style={style}><Ember screen="morning" /></div>; }
export function R4ACrossCheck({ className, style }: P) { return <div className={className} style={style}><Ember screen="crossCheck" /></div>; }
export function R4APayment({ className, style }: P) { return <div className={className} style={style}><Ember screen="payment" /></div>; }
export function R4AAway({ className, style }: P) { return <div className={className} style={style}><Ember screen="away" /></div>; }
export function R4DirB({ className, style }: P) { return <DirectionCard d={R4.B} className={className} style={style} />; }
export function R4BRest({ className, style }: P) { return <div className={className} style={style}><Console screen="rest" /></div>; }
export function R4BListening({ className, style }: P) { return <div className={className} style={style}><Console screen="listening" /></div>; }
export function R4BWorking({ className, style }: P) { return <div className={className} style={style}><Console screen="working" /></div>; }
export function R4BReadback({ className, style }: P) { return <div className={className} style={style}><Console screen="readback" /></div>; }
export function R4BYourTurn({ className, style }: P) { return <div className={className} style={style}><Console screen="yourTurn" /></div>; }
export function R4BChanging({ className, style }: P) { return <div className={className} style={style}><Console screen="changing" /></div>; }
export function R4BChanged({ className, style }: P) { return <div className={className} style={style}><Console screen="changed" /></div>; }
export function R4BNotAYes({ className, style }: P) { return <div className={className} style={style}><Console screen="notAYes" /></div>; }
export function R4BNotSure({ className, style }: P) { return <div className={className} style={style}><Console screen="notSure" /></div>; }
export function R4BSending({ className, style }: P) { return <div className={className} style={style}><Console screen="sending" /></div>; }
export function R4BDelivered({ className, style }: P) { return <div className={className} style={style}><Console screen="delivered" /></div>; }
export function R4BFailed({ className, style }: P) { return <div className={className} style={style}><Console screen="failed" /></div>; }
export function R4BMorning({ className, style }: P) { return <div className={className} style={style}><Console screen="morning" /></div>; }
export function R4BCrossCheck({ className, style }: P) { return <div className={className} style={style}><Console screen="crossCheck" /></div>; }
export function R4BPayment({ className, style }: P) { return <div className={className} style={style}><Console screen="payment" /></div>; }
export function R4BAway({ className, style }: P) { return <div className={className} style={style}><Console screen="away" /></div>; }
export function R4DirC({ className, style }: P) { return <DirectionCard d={R4.C} className={className} style={style} />; }
export function R4CRest({ className, style }: P) { return <div className={className} style={style}><Daylight screen="rest" /></div>; }
export function R4CListening({ className, style }: P) { return <div className={className} style={style}><Daylight screen="listening" /></div>; }
export function R4CWorking({ className, style }: P) { return <div className={className} style={style}><Daylight screen="working" /></div>; }
export function R4CReadback({ className, style }: P) { return <div className={className} style={style}><Daylight screen="readback" /></div>; }
export function R4CYourTurn({ className, style }: P) { return <div className={className} style={style}><Daylight screen="yourTurn" /></div>; }
export function R4CChanging({ className, style }: P) { return <div className={className} style={style}><Daylight screen="changing" /></div>; }
export function R4CChanged({ className, style }: P) { return <div className={className} style={style}><Daylight screen="changed" /></div>; }
export function R4CNotAYes({ className, style }: P) { return <div className={className} style={style}><Daylight screen="notAYes" /></div>; }
export function R4CNotSure({ className, style }: P) { return <div className={className} style={style}><Daylight screen="notSure" /></div>; }
export function R4CSending({ className, style }: P) { return <div className={className} style={style}><Daylight screen="sending" /></div>; }
export function R4CDelivered({ className, style }: P) { return <div className={className} style={style}><Daylight screen="delivered" /></div>; }
export function R4CFailed({ className, style }: P) { return <div className={className} style={style}><Daylight screen="failed" /></div>; }
export function R4CMorning({ className, style }: P) { return <div className={className} style={style}><Daylight screen="morning" /></div>; }
export function R4CCrossCheck({ className, style }: P) { return <div className={className} style={style}><Daylight screen="crossCheck" /></div>; }
export function R4CPayment({ className, style }: P) { return <div className={className} style={style}><Daylight screen="payment" /></div>; }
export function R4CAway({ className, style }: P) { return <div className={className} style={style}><Daylight screen="away" /></div>; }
