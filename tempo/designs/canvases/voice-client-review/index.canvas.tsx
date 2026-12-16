import { Canvas, Storyboard } from "tempo-sdk/canvas";
import {
  Principles as Principles2,
  A1Listening,
  A2Approval,
  A3Morning,
  A4Progress,
  A5CrossCheck,
  A6Devices,
  Alternatives,
  B1Listening,
  B2Approval,
  B3Morning,
  B4Progress,
  B5CrossCheck,
  B6Devices,
  Comparison,
  Components,
  DayIntro,
  Differences,
  EmbIntro,
  F1Listening,
  F2Approval,
  F3Morning,
  F4Progress,
  F5CrossCheck,
  F6Devices,
  Foundations,
  Identity,
  Journey,
  LivingThread,
  Recommendation,
  VoicePair,
  VoiceTests,
  Recovery,
  RecoveryDay,
  RecoveryEmb,
} from "./Boards";

// VOICE · client review. The three directions, each with exactly the six moments the brief asks for:
// 1 approval, 2 listening/thinking/replying, 3 morning brief, 4 progress and confirmation,
// 5 two-AI cross-check, 6 approval on iPhone and Apple Watch.
// 01–02 overview · 03 Signature (recommended) · 04 Daylight · 05 Ember · 06 playable demo, recommendation and tests.
// Exploration history stays in the working file: canvases/voice-design-exploration.
export default function VoiceClientReviewCanvas() {
  return (
    <Canvas name="VOICE Client Review" backgroundColor="#232323">
      <Storyboard id="Principles" name="01 — Product principles" component={Principles2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Comparison" name="02 — Three directions, one product" component={Comparison} layout={{ x: 1600, y: 0 }} />
      <Storyboard id="VoicePair" name="02 — How each direction hears Brent" component={VoicePair} layout={{ x: 3920, y: 0 }} />
      <Storyboard id="Differences" name="02 — Shared rules, three skins" component={Differences} layout={{ x: 6240, y: 0 }} />
      <Storyboard id="Alternatives" name="02 — Alternatives we considered" component={Alternatives} layout={{ x: 7840, y: 0 }} />

      <Storyboard id="Identity" name="03 — Signature · Identity" component={Identity} layout={{ x: 0, y: 1800 }} />
      <Storyboard id="LivingThread" name="03 — Signature · The idea, the Living Thread" component={LivingThread} layout={{ x: 1600, y: 1800 }} />
      <Storyboard id="Foundations" name="03 — Signature · Foundations" component={Foundations} layout={{ x: 3920, y: 1800 }} />
      <Storyboard id="Components" name="03 — Signature · Components" component={Components} layout={{ x: 5520, y: 1800 }} />

      <Storyboard id="A2Approval" name="03 — Signature · 1 · Approval" component={A2Approval} layout={{ x: 0, y: 4300 }} />
      <Storyboard id="A1Listening" name="03 — Signature · 2 · Listening, thinking and replying" component={A1Listening} layout={{ x: 1600, y: 4300 }} />
      <Storyboard id="A3Morning" name="03 — Signature · 3 · Morning brief" component={A3Morning} layout={{ x: 3200, y: 4300 }} />
      <Storyboard id="A4Progress" name="03 — Signature · 4 · Progress and confirmation" component={A4Progress} layout={{ x: 4800, y: 4300 }} />
      <Storyboard id="A5CrossCheck" name="03 — Signature · 5 · Two-AI cross-check" component={A5CrossCheck} layout={{ x: 6400, y: 4300 }} />
      <Storyboard id="A6Devices" name="03 — Signature · 6 · Approval on iPhone and Apple Watch" component={A6Devices} layout={{ x: 8000, y: 4300 }} />
      <Storyboard id="Recovery" name="03 — Signature · When things go wrong" component={Recovery} layout={{ x: 9720, y: 4300 }} />

      <Storyboard id="DayIntro" name="04 — Daylight · The idea" component={DayIntro} layout={{ x: 0, y: 5840 }} />

      <Storyboard id="B2Approval" name="04 — Daylight · 1 · Approval" component={B2Approval} layout={{ x: 0, y: 7040 }} />
      <Storyboard id="B1Listening" name="04 — Daylight · 2 · Listening, thinking and replying" component={B1Listening} layout={{ x: 1600, y: 7040 }} />
      <Storyboard id="B3Morning" name="04 — Daylight · 3 · Morning brief" component={B3Morning} layout={{ x: 3200, y: 7040 }} />
      <Storyboard id="B4Progress" name="04 — Daylight · 4 · Progress and confirmation" component={B4Progress} layout={{ x: 4800, y: 7040 }} />
      <Storyboard id="B5CrossCheck" name="04 — Daylight · 5 · Two-AI cross-check" component={B5CrossCheck} layout={{ x: 6400, y: 7040 }} />
      <Storyboard id="B6Devices" name="04 — Daylight · 6 · Approval on iPhone and Apple Watch" component={B6Devices} layout={{ x: 8000, y: 7040 }} />
      <Storyboard id="RecoveryDay" name="04 — Daylight · When things go wrong" component={RecoveryDay} layout={{ x: 9720, y: 7040 }} />

      <Storyboard id="EmbIntro" name="05 — Ember · The idea" component={EmbIntro} layout={{ x: 0, y: 8580 }} />

      <Storyboard id="F2Approval" name="05 — Ember · 1 · Approval" component={F2Approval} layout={{ x: 0, y: 9780 }} />
      <Storyboard id="F1Listening" name="05 — Ember · 2 · Listening, thinking and replying" component={F1Listening} layout={{ x: 1600, y: 9780 }} />
      <Storyboard id="F3Morning" name="05 — Ember · 3 · Morning brief" component={F3Morning} layout={{ x: 3200, y: 9780 }} />
      <Storyboard id="F4Progress" name="05 — Ember · 4 · Progress and confirmation" component={F4Progress} layout={{ x: 4800, y: 9780 }} />
      <Storyboard id="F5CrossCheck" name="05 — Ember · 5 · Two-AI cross-check" component={F5CrossCheck} layout={{ x: 6400, y: 9780 }} />
      <Storyboard id="F6Devices" name="05 — Ember · 6 · Approval on iPhone and Apple Watch" component={F6Devices} layout={{ x: 8000, y: 9780 }} />
      <Storyboard id="RecoveryEmb" name="05 — Ember · When things go wrong" component={RecoveryEmb} layout={{ x: 9720, y: 9780 }} />

      <Storyboard id="Journey" name="06 — Playable Sam flow · simulated prototype (clicks stand in for voice)" component={Journey} layout={{ x: 0, y: 11320 }} />
      <Storyboard id="Recommendation" name="06 — Recommendation" component={Recommendation} layout={{ x: 1600, y: 11320 }} />
      <Storyboard id="VoiceTests" name="06 — Voice-only test script and accessibility sheet" component={VoiceTests} layout={{ x: 3200, y: 11320 }} />
    </Canvas>
  );
}
