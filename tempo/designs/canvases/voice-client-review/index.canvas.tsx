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
  Alternatives,
  Presence,
  Recovery,
  VoiceTests,
  D1Partial,
  D2Network,
  D3Expired,
  D4Duplicate,
  D5Timeout,
  E1Partial,
  E2Network,
  E3Expired,
  E4Duplicate,
  E5Timeout,
  F0Rest,
  F1Listening,
  F2Approval,
  F3Morning,
  F4Progress,
  F5CrossCheck,
  F6Devices,
  G1Partial,
  G2Network,
  G3Expired,
  G4Duplicate,
  G5Timeout,
  H1Clarify,
  H2Identity,
  H3Payment,
  H4Calendar,
  H5Message,
  H6Access,
  K1Clarify,
  K2Identity,
  K3Payment,
  K4Calendar,
  K5Message,
  K6Access,
  DayIntro,
  EmbIntro,
} from "./Boards";

// VOICE · client review. Three complete directions, each with the same structure:
// the idea, six core screens with devices, trust and breadth, and failures.
// 01–02 overview · 03 Signature (recommended) · 04 Daylight · 05 Ember · 06 shared behaviour · 07 tests and recommendation.
// Exploration history stays in the working file: canvases/voice-design-exploration.
export default function VoiceClientReviewCanvas() {
  return (
    <Canvas name="VOICE Client Review" backgroundColor="#232323">
      <Storyboard id="Principles" name="01 — Product principles" component={Principles2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Comparison" name="02 — Three directions, one product" component={Comparison} layout={{ x: 1600, y: 0 }} />
      <Storyboard id="VoicePair" name="02 — How each direction hears Brent" component={VoicePair} layout={{ x: 3920, y: 0 }} />
      <Storyboard id="Differences" name="02 — Shared rules, three skins" component={Differences} layout={{ x: 6240, y: 0 }} />
      <Storyboard id="Alternatives" name="02 — Alternatives we considered" component={Alternatives} layout={{ x: 7840, y: 0 }} />

      <Storyboard id="Identity" name="03 — Signature · Identity" component={Identity} layout={{ x: 0, y: 2600 }} />
      <Storyboard id="LivingThread" name="03 — Signature · The idea, the Living Thread" component={LivingThread} layout={{ x: 1600, y: 2600 }} />
      <Storyboard id="Foundations" name="03 — Signature · Foundations" component={Foundations} layout={{ x: 3920, y: 2600 }} />
      <Storyboard id="Components" name="03 — Signature · Components" component={Components} layout={{ x: 5520, y: 2600 }} />

      <Storyboard id="A0Rest" name="03 — Signature · Resting" component={A0Rest} layout={{ x: 0, y: 5100 }} />
      <Storyboard id="A1Listening" name="03 — Signature · 1 · Listening / speaking" component={A1Listening} layout={{ x: 1600, y: 5100 }} />
      <Storyboard id="A2Approval" name="03 — Signature · 2 · Approval" component={A2Approval} layout={{ x: 3200, y: 5100 }} />
      <Storyboard id="A3Morning" name="03 — Signature · 3 · Morning brief" component={A3Morning} layout={{ x: 4800, y: 5100 }} />
      <Storyboard id="A4Progress" name="03 — Signature · 4 · Progress and confirmation" component={A4Progress} layout={{ x: 6400, y: 5100 }} />
      <Storyboard id="A5CrossCheck" name="03 — Signature · 5 · Two-AI cross-check" component={A5CrossCheck} layout={{ x: 8000, y: 5100 }} />
      <Storyboard id="A6Devices" name="03 — Signature · 6 · iPhone and Apple Watch" component={A6Devices} layout={{ x: 9600, y: 5100 }} />

      <Storyboard id="C1Clarify" name="03 — Signature · Trust · Misheard word, checked" component={C1Clarify} layout={{ x: 0, y: 6640 }} />
      <Storyboard id="C2Identity" name="03 — Signature · Trust · Can’t confirm it’s Brent" component={C2Identity} layout={{ x: 1600, y: 6640 }} />
      <Storyboard id="C3Payment" name="03 — Signature · Trust · Proof it’s you, then payment" component={C3Payment} layout={{ x: 3200, y: 6640 }} />
      <Storyboard id="C4Calendar" name="03 — Signature · Breadth · Calendar reschedule" component={C4Calendar} layout={{ x: 4800, y: 6640 }} />
      <Storyboard id="C5Message" name="03 — Signature · Breadth · Messages reply" component={C5Message} layout={{ x: 6400, y: 6640 }} />
      <Storyboard id="C6Access" name="03 — Signature · Setup · What VOICE can reach" component={C6Access} layout={{ x: 8000, y: 6640 }} />

      <Storyboard id="D1Partial" name="03 — Signature · Failure · Sent, not filed" component={D1Partial} layout={{ x: 0, y: 7740 }} />
      <Storyboard id="D2Network" name="03 — Signature · Failure · Connection lost" component={D2Network} layout={{ x: 1600, y: 7740 }} />
      <Storyboard id="D3Expired" name="03 — Signature · Failure · Access expired" component={D3Expired} layout={{ x: 3200, y: 7740 }} />
      <Storyboard id="D4Duplicate" name="03 — Signature · Failure · Duplicate request held" component={D4Duplicate} layout={{ x: 4800, y: 7740 }} />
      <Storyboard id="D5Timeout" name="03 — Signature · Failure · Delivery not confirmed" component={D5Timeout} layout={{ x: 6400, y: 7740 }} />

      <Storyboard id="DayIntro" name="04 — Daylight · The idea" component={DayIntro} layout={{ x: 0, y: 9240 }} />

      <Storyboard id="B0Rest" name="04 — Daylight · Resting" component={B0Rest} layout={{ x: 0, y: 10440 }} />
      <Storyboard id="B1Listening" name="04 — Daylight · 1 · Listening / speaking" component={B1Listening} layout={{ x: 1600, y: 10440 }} />
      <Storyboard id="B2Approval" name="04 — Daylight · 2 · Approval" component={B2Approval} layout={{ x: 3200, y: 10440 }} />
      <Storyboard id="B3Morning" name="04 — Daylight · 3 · Morning brief" component={B3Morning} layout={{ x: 4800, y: 10440 }} />
      <Storyboard id="B4Progress" name="04 — Daylight · 4 · Progress and confirmation" component={B4Progress} layout={{ x: 6400, y: 10440 }} />
      <Storyboard id="B5CrossCheck" name="04 — Daylight · 5 · Two-AI cross-check" component={B5CrossCheck} layout={{ x: 8000, y: 10440 }} />
      <Storyboard id="B6Devices" name="04 — Daylight · 6 · iPhone and Apple Watch" component={B6Devices} layout={{ x: 9600, y: 10440 }} />

      <Storyboard id="H1Clarify" name="04 — Daylight · Trust · Misheard word, checked" component={H1Clarify} layout={{ x: 0, y: 11980 }} />
      <Storyboard id="H2Identity" name="04 — Daylight · Trust · Can’t confirm it’s Brent" component={H2Identity} layout={{ x: 1600, y: 11980 }} />
      <Storyboard id="H3Payment" name="04 — Daylight · Trust · Proof it’s you, then payment" component={H3Payment} layout={{ x: 3200, y: 11980 }} />
      <Storyboard id="H4Calendar" name="04 — Daylight · Breadth · Calendar reschedule" component={H4Calendar} layout={{ x: 4800, y: 11980 }} />
      <Storyboard id="H5Message" name="04 — Daylight · Breadth · Messages reply" component={H5Message} layout={{ x: 6400, y: 11980 }} />
      <Storyboard id="H6Access" name="04 — Daylight · Setup · What VOICE can reach" component={H6Access} layout={{ x: 8000, y: 11980 }} />

      <Storyboard id="E1Partial" name="04 — Daylight · Failure · Sent, not filed" component={E1Partial} layout={{ x: 0, y: 13080 }} />
      <Storyboard id="E2Network" name="04 — Daylight · Failure · Connection lost" component={E2Network} layout={{ x: 1600, y: 13080 }} />
      <Storyboard id="E3Expired" name="04 — Daylight · Failure · Access expired" component={E3Expired} layout={{ x: 3200, y: 13080 }} />
      <Storyboard id="E4Duplicate" name="04 — Daylight · Failure · Duplicate request held" component={E4Duplicate} layout={{ x: 4800, y: 13080 }} />
      <Storyboard id="E5Timeout" name="04 — Daylight · Failure · Delivery not confirmed" component={E5Timeout} layout={{ x: 6400, y: 13080 }} />

      <Storyboard id="EmbIntro" name="05 — Ember · The idea" component={EmbIntro} layout={{ x: 0, y: 14580 }} />

      <Storyboard id="F0Rest" name="05 — Ember · Resting" component={F0Rest} layout={{ x: 0, y: 15780 }} />
      <Storyboard id="F1Listening" name="05 — Ember · 1 · Listening / speaking" component={F1Listening} layout={{ x: 1600, y: 15780 }} />
      <Storyboard id="F2Approval" name="05 — Ember · 2 · Approval" component={F2Approval} layout={{ x: 3200, y: 15780 }} />
      <Storyboard id="F3Morning" name="05 — Ember · 3 · Morning brief" component={F3Morning} layout={{ x: 4800, y: 15780 }} />
      <Storyboard id="F4Progress" name="05 — Ember · 4 · Progress and confirmation" component={F4Progress} layout={{ x: 6400, y: 15780 }} />
      <Storyboard id="F5CrossCheck" name="05 — Ember · 5 · Two-AI cross-check" component={F5CrossCheck} layout={{ x: 8000, y: 15780 }} />
      <Storyboard id="F6Devices" name="05 — Ember · 6 · iPhone and Apple Watch" component={F6Devices} layout={{ x: 9600, y: 15780 }} />

      <Storyboard id="K1Clarify" name="05 — Ember · Trust · Misheard word, checked" component={K1Clarify} layout={{ x: 0, y: 17320 }} />
      <Storyboard id="K2Identity" name="05 — Ember · Trust · Can’t confirm it’s Brent" component={K2Identity} layout={{ x: 1600, y: 17320 }} />
      <Storyboard id="K3Payment" name="05 — Ember · Trust · Proof it’s you, then payment" component={K3Payment} layout={{ x: 3200, y: 17320 }} />
      <Storyboard id="K4Calendar" name="05 — Ember · Breadth · Calendar reschedule" component={K4Calendar} layout={{ x: 4800, y: 17320 }} />
      <Storyboard id="K5Message" name="05 — Ember · Breadth · Messages reply" component={K5Message} layout={{ x: 6400, y: 17320 }} />
      <Storyboard id="K6Access" name="05 — Ember · Setup · What VOICE can reach" component={K6Access} layout={{ x: 8000, y: 17320 }} />

      <Storyboard id="G1Partial" name="05 — Ember · Failure · Sent, not filed" component={G1Partial} layout={{ x: 0, y: 18420 }} />
      <Storyboard id="G2Network" name="05 — Ember · Failure · Connection lost" component={G2Network} layout={{ x: 1600, y: 18420 }} />
      <Storyboard id="G3Expired" name="05 — Ember · Failure · Access expired" component={G3Expired} layout={{ x: 3200, y: 18420 }} />
      <Storyboard id="G4Duplicate" name="05 — Ember · Failure · Duplicate request held" component={G4Duplicate} layout={{ x: 4800, y: 18420 }} />
      <Storyboard id="G5Timeout" name="05 — Ember · Failure · Delivery not confirmed" component={G5Timeout} layout={{ x: 6400, y: 18420 }} />

      <Storyboard id="States" name="06 — Shared · Essential states" component={States} layout={{ x: 0, y: 19920 }} />
      <Storyboard id="Journey" name="06 — Shared · Core journey · simulated prototype (clicks stand in for voice)" component={Journey} layout={{ x: 2320, y: 19920 }} />
      <Storyboard id="Presence" name="06 — Shared · States of presence" component={Presence} layout={{ x: 3920, y: 19920 }} />

      <Storyboard id="Recovery" name="06 — Shared · When things go wrong" component={Recovery} layout={{ x: 0, y: 22440 }} />

      <Storyboard id="VoiceTests" name="07 — Voice-only test script and accessibility sheet" component={VoiceTests} layout={{ x: 0, y: 23840 }} />
      <Storyboard id="Recommendation" name="07 — Recommendation" component={Recommendation} layout={{ x: 2320, y: 23840 }} />
    </Canvas>
  );
}
