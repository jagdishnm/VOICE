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
  Scope,
  VoiceOnly,
  C1Captions,
  C2Background,
  C3Evidence,
  C4Notice,
  C5Message,
  C6Document,
  C7Calendar,
  C8Permissions,
  C9Recall,
  RecoveryEmb,
} from "./Boards";

// VOICE · client review, read top to bottom.
// 01–02 overview · one band per direction (03 Signature, 04 Daylight, 05 Ember): the idea, the six moments
// from the brief in the same columns, then "When things go wrong" · 06 recommendation, playable flow and tests ·
// 07 Signature's design system as an appendix. Exploration history stays in canvases/voice-design-exploration.
export default function VoiceClientReviewCanvas() {
  return (
    <Canvas name="VOICE Client Review" backgroundColor="#232323">
      <Storyboard id="Principles" name="01 — Product principles" component={Principles2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Comparison" name="02 — Three directions, one product" component={Comparison} layout={{ x: 1600, y: 0 }} />
      <Storyboard id="VoicePair" name="02 — How each direction hears Brent" component={VoicePair} layout={{ x: 3920, y: 0 }} />
      <Storyboard id="Differences" name="02 — Shared rules, three skins" component={Differences} layout={{ x: 6240, y: 0 }} />
      <Storyboard id="Alternatives" name="02 — Alternatives we considered" component={Alternatives} layout={{ x: 7840, y: 0 }} />

      <Storyboard id="Identity" name="03 — Signature · The idea" component={Identity} layout={{ x: 0, y: 1800 }} />
      <Storyboard id="A2Approval" name="03 — Signature · 1 · Approval" component={A2Approval} layout={{ x: 1600, y: 1800 }} />
      <Storyboard id="A1Listening" name="03 — Signature · 2 · Listening, thinking and replying" component={A1Listening} layout={{ x: 3200, y: 1800 }} />
      <Storyboard id="A3Morning" name="03 — Signature · 3 · Morning brief" component={A3Morning} layout={{ x: 4800, y: 1800 }} />
      <Storyboard id="A4Progress" name="03 — Signature · 4 · Progress and confirmation" component={A4Progress} layout={{ x: 6400, y: 1800 }} />
      <Storyboard id="A5CrossCheck" name="03 — Signature · 5 · Two-AI cross-check" component={A5CrossCheck} layout={{ x: 8000, y: 1800 }} />
      <Storyboard id="A6Devices" name="03 — Signature · 6 · Approval on iPhone and Apple Watch" component={A6Devices} layout={{ x: 9600, y: 1800 }} />
      <Storyboard id="Recovery" name="03 — Signature · When things go wrong" component={Recovery} layout={{ x: 11320, y: 1800 }} />

      <Storyboard id="DayIntro" name="04 — Daylight · The idea" component={DayIntro} layout={{ x: 0, y: 4400 }} />
      <Storyboard id="B2Approval" name="04 — Daylight · 1 · Approval" component={B2Approval} layout={{ x: 1600, y: 4400 }} />
      <Storyboard id="B1Listening" name="04 — Daylight · 2 · Listening, thinking and replying" component={B1Listening} layout={{ x: 3200, y: 4400 }} />
      <Storyboard id="B3Morning" name="04 — Daylight · 3 · Morning brief" component={B3Morning} layout={{ x: 4800, y: 4400 }} />
      <Storyboard id="B4Progress" name="04 — Daylight · 4 · Progress and confirmation" component={B4Progress} layout={{ x: 6400, y: 4400 }} />
      <Storyboard id="B5CrossCheck" name="04 — Daylight · 5 · Two-AI cross-check" component={B5CrossCheck} layout={{ x: 8000, y: 4400 }} />
      <Storyboard id="B6Devices" name="04 — Daylight · 6 · Approval on iPhone and Apple Watch" component={B6Devices} layout={{ x: 9600, y: 4400 }} />
      <Storyboard id="RecoveryDay" name="04 — Daylight · When things go wrong" component={RecoveryDay} layout={{ x: 11320, y: 4400 }} />

      <Storyboard id="EmbIntro" name="05 — Ember · The idea" component={EmbIntro} layout={{ x: 0, y: 7000 }} />
      <Storyboard id="F2Approval" name="05 — Ember · 1 · Approval" component={F2Approval} layout={{ x: 1600, y: 7000 }} />
      <Storyboard id="F1Listening" name="05 — Ember · 2 · Listening, thinking and replying" component={F1Listening} layout={{ x: 3200, y: 7000 }} />
      <Storyboard id="F3Morning" name="05 — Ember · 3 · Morning brief" component={F3Morning} layout={{ x: 4800, y: 7000 }} />
      <Storyboard id="F4Progress" name="05 — Ember · 4 · Progress and confirmation" component={F4Progress} layout={{ x: 6400, y: 7000 }} />
      <Storyboard id="F5CrossCheck" name="05 — Ember · 5 · Two-AI cross-check" component={F5CrossCheck} layout={{ x: 8000, y: 7000 }} />
      <Storyboard id="F6Devices" name="05 — Ember · 6 · Approval on iPhone and Apple Watch" component={F6Devices} layout={{ x: 9600, y: 7000 }} />
      <Storyboard id="RecoveryEmb" name="05 — Ember · When things go wrong" component={RecoveryEmb} layout={{ x: 11320, y: 7000 }} />

      <Storyboard id="VoiceOnly" name="10 — Signature · One task, voice only" component={VoiceOnly} layout={{ x: 0, y: 13600 }} />
      <Storyboard id="C1Captions" name="10 — Signature · Text mode for deaf and hard of hearing" component={C1Captions} layout={{ x: 2320, y: 13600 }} />
      <Storyboard id="C5Message" name="10 — Signature · Messages" component={C5Message} layout={{ x: 3920, y: 13600 }} />
      <Storyboard id="C6Document" name="10 — Signature · Documents" component={C6Document} layout={{ x: 5520, y: 13600 }} />
      <Storyboard id="C7Calendar" name="10 — Signature · Calendar" component={C7Calendar} layout={{ x: 7120, y: 13600 }} />
      <Storyboard id="C2Background" name="10 — Signature · Running in the background" component={C2Background} layout={{ x: 2320, y: 14700 }} />
      <Storyboard id="C4Notice" name="10 — Signature · A notice that earns its interruption" component={C4Notice} layout={{ x: 3920, y: 14700 }} />
      <Storyboard id="C3Evidence" name="10 — Signature · How this was checked" component={C3Evidence} layout={{ x: 5520, y: 14700 }} />
      <Storyboard id="C9Recall" name="10 — Signature · Recalling context" component={C9Recall} layout={{ x: 7120, y: 14700 }} />
      <Storyboard id="C8Permissions" name="10 — Signature · Connected services and permissions" component={C8Permissions} layout={{ x: 8720, y: 14700 }} />

      <Storyboard id="Recommendation" name="06 — Recommendation" component={Recommendation} layout={{ x: 0, y: 9600 }} />
      <Storyboard id="Scope" name="07 — Phase 1 scope · designed, simulated, to validate" component={Scope} layout={{ x: 1600, y: 9600 }} />
      <Storyboard id="Journey" name="08 — Playable Sam flow · simulated prototype (clicks stand in for voice)" component={Journey} layout={{ x: 3200, y: 9600 }} />
      <Storyboard id="VoiceTests" name="08 — Voice-only test script and accessibility sheet" component={VoiceTests} layout={{ x: 4800, y: 9600 }} />

      <Storyboard id="LivingThread" name="09 — Signature system · The Living Thread" component={LivingThread} layout={{ x: 0, y: 11400 }} />
      <Storyboard id="Foundations" name="09 — Signature system · Foundations" component={Foundations} layout={{ x: 2320, y: 11400 }} />
      <Storyboard id="Components" name="09 — Signature system · Components" component={Components} layout={{ x: 3920, y: 11400 }} />
    </Canvas>
  );
}
