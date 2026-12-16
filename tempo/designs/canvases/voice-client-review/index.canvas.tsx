import { Canvas, Storyboard } from "tempo-sdk/canvas";
import {
  Principles as Principles2,
  Comparison,
  Identity,
  Foundations,
  Components,
  Differences,
  A0Rest,
  A1Listening,
  A2Approval,
  A3Morning,
  A4Progress,
  A5CrossCheck,
  A6Devices,
  B0Rest,
  B1Listening,
  B2Approval,
  B3Morning,
  B4Progress,
  B5CrossCheck,
  B6Devices,
  States,
  Journey,
  C1Clarify,
  C2Identity,
  C3Payment,
  C4Calendar,
  C5Message,
  C6Access,
  Recommendation,
  LivingThread,
  VoicePair,
  Presence,
  Recovery,
  VoiceTests,
} from "./Boards";

// VOICE · client review. Two complete directions (Signature, recommended; Console), the same six core
// deliverables in each, shared rules, the essential states and one clickable journey.
// Exploration history stays in the working file: canvases/voice-design-exploration.
export default function VoiceClientReviewCanvas() {
  return (
    <Canvas name="VOICE Client Review" backgroundColor="#232323">
      <Storyboard id="Principles" name="01 — Product principles" component={Principles2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Comparison" name="02 — Two directions, one product" component={Comparison} layout={{ x: 1600, y: 0 }} />
      <Storyboard id="LivingThread" name="02 — The visual idea · The Living Thread" component={LivingThread} layout={{ x: 3920, y: 0 }} />
      <Storyboard id="VoicePair" name="02 — How each direction hears Brent" component={VoicePair} layout={{ x: 6240, y: 0 }} />

      <Storyboard id="Identity" name="03 — Signature identity" component={Identity} layout={{ x: 0, y: 1500 }} />
      <Storyboard id="Foundations" name="03 — Foundations" component={Foundations} layout={{ x: 1600, y: 1500 }} />
      <Storyboard id="Components" name="03 — Shared components" component={Components} layout={{ x: 3200, y: 1500 }} />
      <Storyboard id="Differences" name="03 — Shared rules, two skins" component={Differences} layout={{ x: 4800, y: 1500 }} />

      <Storyboard id="A0Rest" name="04 — Signature · Resting" component={A0Rest} layout={{ x: 0, y: 3700 }} />
      <Storyboard id="A1Listening" name="04 — Signature · 1 · Listening / speaking" component={A1Listening} layout={{ x: 1600, y: 3700 }} />
      <Storyboard id="A2Approval" name="04 — Signature · 2 · Approval" component={A2Approval} layout={{ x: 3200, y: 3700 }} />
      <Storyboard id="A3Morning" name="04 — Signature · 3 · Morning brief" component={A3Morning} layout={{ x: 4800, y: 3700 }} />
      <Storyboard id="A4Progress" name="04 — Signature · 4 · Progress and confirmation" component={A4Progress} layout={{ x: 6400, y: 3700 }} />
      <Storyboard id="A5CrossCheck" name="04 — Signature · 5 · Two-AI cross-check" component={A5CrossCheck} layout={{ x: 8000, y: 3700 }} />
      <Storyboard id="A6Devices" name="04 — Signature · 6 · iPhone and Apple Watch" component={A6Devices} layout={{ x: 9600, y: 3700 }} />

      <Storyboard id="B0Rest" name="05 — Console · Resting" component={B0Rest} layout={{ x: 0, y: 5200 }} />
      <Storyboard id="B1Listening" name="05 — Console · 1 · Listening / speaking" component={B1Listening} layout={{ x: 1600, y: 5200 }} />
      <Storyboard id="B2Approval" name="05 — Console · 2 · Approval" component={B2Approval} layout={{ x: 3200, y: 5200 }} />
      <Storyboard id="B3Morning" name="05 — Console · 3 · Morning brief" component={B3Morning} layout={{ x: 4800, y: 5200 }} />
      <Storyboard id="B4Progress" name="05 — Console · 4 · Progress and confirmation" component={B4Progress} layout={{ x: 6400, y: 5200 }} />
      <Storyboard id="B5CrossCheck" name="05 — Console · 5 · Two-AI cross-check" component={B5CrossCheck} layout={{ x: 8000, y: 5200 }} />
      <Storyboard id="B6Devices" name="05 — Console · 6 · iPhone and Apple Watch" component={B6Devices} layout={{ x: 9600, y: 5200 }} />

      <Storyboard id="C1Clarify" name="06 — Trust · Misheard word, checked" component={C1Clarify} layout={{ x: 0, y: 6700 }} />
      <Storyboard id="C2Identity" name="06 — Trust · Can’t confirm it’s Brent" component={C2Identity} layout={{ x: 1600, y: 6700 }} />
      <Storyboard id="C3Payment" name="06 — Trust · Proof it’s you, then payment" component={C3Payment} layout={{ x: 3200, y: 6700 }} />
      <Storyboard id="C4Calendar" name="06 — Breadth · Calendar reschedule" component={C4Calendar} layout={{ x: 4800, y: 6700 }} />
      <Storyboard id="C5Message" name="06 — Breadth · Messages reply" component={C5Message} layout={{ x: 6400, y: 6700 }} />
      <Storyboard id="C6Access" name="06 — Setup · What VOICE can reach" component={C6Access} layout={{ x: 8000, y: 6700 }} />

      <Storyboard id="States" name="07 — Essential states" component={States} layout={{ x: 0, y: 8200 }} />
      <Storyboard id="Journey" name="08 — Core journey · simulated prototype (clicks stand in for voice)" component={Journey} layout={{ x: 2400, y: 8200 }} />
      <Storyboard id="Recommendation" name="09 — Recommendation" component={Recommendation} layout={{ x: 4000, y: 8200 }} />
      <Storyboard id="Presence" name="10 — States of presence" component={Presence} layout={{ x: 0, y: 10700 }} />
      <Storyboard id="Recovery" name="11 — When things go wrong" component={Recovery} layout={{ x: 2400, y: 10700 }} />
      <Storyboard id="VoiceTests" name="12 — Voice-only test script and accessibility sheet" component={VoiceTests} layout={{ x: 4800, y: 10700 }} />
    </Canvas>
  );
}
