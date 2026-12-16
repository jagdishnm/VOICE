import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Intro from "./Intro";
import Research from "./Research";
import System from "./System";
import Rest from "./Rest";
import Listening from "./Listening";
import Working from "./Working";
import ReadBack from "./ReadBack";
import YourTurn from "./YourTurn";
import NotSure from "./NotSure";
import Sending from "./Sending";
import Delivered from "./Delivered";
import MorningBrief from "./MorningBrief";
import CrossCheck from "./CrossCheck";
import Payment from "./Payment";
import Failed from "./Failed";
import PhoneLockYourTurn from "./PhoneLockYourTurn";
import PhoneApprove from "./PhoneApprove";
import PhoneLockDelivered from "./PhoneLockDelivered";
import WatchApprove from "./WatchApprove";
import WatchWasThatYou from "./WatchWasThatYou";
import WatchDelivered from "./WatchDelivered";
import TeamIdeas from "./TeamIdeas";
import Changing from "./Changing";
import Changed from "./Changed";
import NotAYes from "./NotAYes";
import BChanging from "./BChanging";
import BChanged from "./BChanged";
import BNotAYes from "./BNotAYes";
import CChanging from "./CChanging";
import CChanged from "./CChanged";
import CNotAYes from "./CNotAYes";
import DirA from "./DirA";
import DirB from "./DirB";
import BRest from "./BRest";
import BListening from "./BListening";
import BWorking from "./BWorking";
import BReadBack from "./BReadBack";
import BYourTurn from "./BYourTurn";
import BNotSure from "./BNotSure";
import BSending from "./BSending";
import BDelivered from "./BDelivered";
import BFailed from "./BFailed";
import BMorningBrief from "./BMorningBrief";
import BCrossCheck from "./BCrossCheck";
import BPayment from "./BPayment";
import DirC from "./DirC";
import CRest from "./CRest";
import CListening from "./CListening";
import CWorking from "./CWorking";
import CReadBack from "./CReadBack";
import CYourTurn from "./CYourTurn";
import CNotSure from "./CNotSure";
import CSending from "./CSending";
import CDelivered from "./CDelivered";
import CFailed from "./CFailed";
import CMorningBrief from "./CMorningBrief";
import CCrossCheck from "./CCrossCheck";
import CPayment from "./CPayment";
import { R4DirA, R4ARest, R4AListening, R4AWorking, R4AReadback, R4AYourTurn, R4AChanging, R4AChanged, R4ANotAYes, R4ANotSure, R4ASending, R4ADelivered, R4AFailed, R4AMorning, R4ACrossCheck, R4APayment, R4AAway, R4DirB, R4BRest, R4BListening, R4BWorking, R4BReadback, R4BYourTurn, R4BChanging, R4BChanged, R4BNotAYes, R4BNotSure, R4BSending, R4BDelivered, R4BFailed, R4BMorning, R4BCrossCheck, R4BPayment, R4BAway, R4DirC, R4CRest, R4CListening, R4CWorking, R4CReadback, R4CYourTurn, R4CChanging, R4CChanged, R4CNotAYes, R4CNotSure, R4CSending, R4CDelivered, R4CFailed, R4CMorning, R4CCrossCheck, R4CPayment, R4CAway } from "./Round4";
import { VoiceConcepts } from "./Concepts";
import { R5Landscape, R5Identity, R5Rest, R5Listening, R5Working, R5Readback, R5YourTurn, R5Changing, R5Changed, R5NotAYes, R5NotSure, R5Sending, R5Delivered, R5Failed, R5Morning, R5CrossCheck, R5Payment, R5Away } from "./Round5";

// VOICE · design exploration ARCHIVE. The current recommendation and client package live in canvases/voice-client-review.
// VOICE · three directions with one set of rules. Every screen renders real components in src/voice.
// Each block: direction card, then the same 15 states in the same order, so any screen can be compared across A, B and C.
export default function VoiceDesignExplorationCanvas() {
  return (
    <Canvas name="VOICE Design Exploration" backgroundColor="#232323">
      <Storyboard id="Intro" name="Archive · Rounds 1–3 · Three directions, one set of rules" component={Intro} layout={{ x: 0, y: 0 }} />
      <Storyboard id="TeamIdeas" name="Archive · From the team’s explorations" component={TeamIdeas} layout={{ x: 1600, y: 0 }} />
      <Storyboard id="Research" name="Archive · What competitors do" component={Research} layout={{ x: 3200, y: 0 }} />
      <Storyboard id="System" name="Archive · Five states" component={System} layout={{ x: 4800, y: 0 }} />
      <Storyboard id="VoiceConcepts" name="Voice concepts · one per variation" component={VoiceConcepts} layout={{ x: 8000, y: 0 }} />

      <Storyboard id="DirA" name="Round 1 · Read-back · direction" component={DirA} layout={{ x: 0, y: 1100 }} />
      <Storyboard id="Rest" name="A · Resting" component={Rest} layout={{ x: 1600, y: 1100 }} />
      <Storyboard id="Listening" name="A · Listening" component={Listening} layout={{ x: 3200, y: 1100 }} />
      <Storyboard id="Working" name="A · Working" component={Working} layout={{ x: 4800, y: 1100 }} />
      <Storyboard id="ReadBack" name="A · Reading back" component={ReadBack} layout={{ x: 6400, y: 1100 }} />
      <Storyboard id="YourTurn" name="A · Your turn" component={YourTurn} layout={{ x: 1600, y: 2200 }} />
      <Storyboard id="Changing" name="A · Changing only the time" component={Changing} layout={{ x: 3200, y: 2200 }} />
      <Storyboard id="Changed" name="A · Changed, new yes needed" component={Changed} layout={{ x: 4800, y: 2200 }} />
      <Storyboard id="NotAYes" name="A · Maybe later, draft kept" component={NotAYes} layout={{ x: 6400, y: 2200 }} />
      <Storyboard id="NotSure" name="A · Not sure it was you" component={NotSure} layout={{ x: 1600, y: 3300 }} />
      <Storyboard id="Sending" name="A · Sending, stop window" component={Sending} layout={{ x: 3200, y: 3300 }} />
      <Storyboard id="Delivered" name="A · Delivered" component={Delivered} layout={{ x: 4800, y: 3300 }} />
      <Storyboard id="Failed" name="A · Didn't reach Sam" component={Failed} layout={{ x: 6400, y: 3300 }} />
      <Storyboard id="MorningBrief" name="A · Morning brief" component={MorningBrief} layout={{ x: 1600, y: 4400 }} />
      <Storyboard id="CrossCheck" name="A · Cross-check" component={CrossCheck} layout={{ x: 3200, y: 4400 }} />
      <Storyboard id="Payment" name="A · Payment, proof it’s you" component={Payment} layout={{ x: 4800, y: 4400 }} />

      <Storyboard id="DirB" name="Round 2 · Runbook · direction" component={DirB} layout={{ x: 0, y: 5700 }} />
      <Storyboard id="BRest" name="B · Resting" component={BRest} layout={{ x: 1600, y: 5700 }} />
      <Storyboard id="BListening" name="B · Listening" component={BListening} layout={{ x: 3200, y: 5700 }} />
      <Storyboard id="BWorking" name="B · Working" component={BWorking} layout={{ x: 4800, y: 5700 }} />
      <Storyboard id="BReadBack" name="B · Reading back" component={BReadBack} layout={{ x: 6400, y: 5700 }} />
      <Storyboard id="BYourTurn" name="B · Your turn" component={BYourTurn} layout={{ x: 1600, y: 6800 }} />
      <Storyboard id="BChanging" name="B · Changing only the time" component={BChanging} layout={{ x: 3200, y: 6800 }} />
      <Storyboard id="BChanged" name="B · Changed, new yes needed" component={BChanged} layout={{ x: 4800, y: 6800 }} />
      <Storyboard id="BNotAYes" name="B · Maybe later, draft kept" component={BNotAYes} layout={{ x: 6400, y: 6800 }} />
      <Storyboard id="BNotSure" name="B · Not sure it was you" component={BNotSure} layout={{ x: 1600, y: 7900 }} />
      <Storyboard id="BSending" name="B · Sending, stop window" component={BSending} layout={{ x: 3200, y: 7900 }} />
      <Storyboard id="BDelivered" name="B · Delivered" component={BDelivered} layout={{ x: 4800, y: 7900 }} />
      <Storyboard id="BFailed" name="B · Didn't reach Sam" component={BFailed} layout={{ x: 6400, y: 7900 }} />
      <Storyboard id="BMorningBrief" name="B · Morning brief" component={BMorningBrief} layout={{ x: 1600, y: 9000 }} />
      <Storyboard id="BCrossCheck" name="B · Cross-check" component={BCrossCheck} layout={{ x: 3200, y: 9000 }} />
      <Storyboard id="BPayment" name="B · Payment, proof it’s you" component={BPayment} layout={{ x: 4800, y: 9000 }} />

      <Storyboard id="DirC" name="Round 3 · Envoy · direction" component={DirC} layout={{ x: 0, y: 10300 }} />
      <Storyboard id="CRest" name="C · Resting" component={CRest} layout={{ x: 1600, y: 10300 }} />
      <Storyboard id="CListening" name="C · Listening" component={CListening} layout={{ x: 3200, y: 10300 }} />
      <Storyboard id="CWorking" name="C · Working" component={CWorking} layout={{ x: 4800, y: 10300 }} />
      <Storyboard id="CReadBack" name="C · Reading back" component={CReadBack} layout={{ x: 6400, y: 10300 }} />
      <Storyboard id="CYourTurn" name="C · Your turn" component={CYourTurn} layout={{ x: 1600, y: 11400 }} />
      <Storyboard id="CChanging" name="C · Changing only the time" component={CChanging} layout={{ x: 3200, y: 11400 }} />
      <Storyboard id="CChanged" name="C · Changed, new yes needed" component={CChanged} layout={{ x: 4800, y: 11400 }} />
      <Storyboard id="CNotAYes" name="C · Maybe later, draft kept" component={CNotAYes} layout={{ x: 6400, y: 11400 }} />
      <Storyboard id="CNotSure" name="C · Not sure it was you" component={CNotSure} layout={{ x: 1600, y: 12500 }} />
      <Storyboard id="CSending" name="C · Sending, stop window" component={CSending} layout={{ x: 3200, y: 12500 }} />
      <Storyboard id="CDelivered" name="C · Delivered" component={CDelivered} layout={{ x: 4800, y: 12500 }} />
      <Storyboard id="CFailed" name="C · Didn't reach Sam" component={CFailed} layout={{ x: 6400, y: 12500 }} />
      <Storyboard id="CMorningBrief" name="C · Morning brief" component={CMorningBrief} layout={{ x: 1600, y: 13600 }} />
      <Storyboard id="CCrossCheck" name="C · Cross-check" component={CCrossCheck} layout={{ x: 3200, y: 13600 }} />
      <Storyboard id="CPayment" name="C · Payment, proof it’s you" component={CPayment} layout={{ x: 4800, y: 13600 }} />

      <Storyboard id="PhoneLockYourTurn" name="iPhone · waiting for your yes" component={PhoneLockYourTurn} layout={{ x: 0, y: 14900 }} />
      <Storyboard id="PhoneApprove" name="iPhone · read and approve" component={PhoneApprove} layout={{ x: 553, y: 14900 }} />
      <Storyboard id="PhoneLockDelivered" name="iPhone · delivered" component={PhoneLockDelivered} layout={{ x: 1106, y: 14900 }} />
      <Storyboard id="WatchApprove" name="Watch · approve" component={WatchApprove} layout={{ x: 1700, y: 14900 }} />
      <Storyboard id="WatchWasThatYou" name="Watch · was that you?" component={WatchWasThatYou} layout={{ x: 2084, y: 14900 }} />
      <Storyboard id="WatchDelivered" name="Watch · delivered" component={WatchDelivered} layout={{ x: 2468, y: 14900 }} />

      {/* Round 4 · the team's three visual languages pushed further: one scene model (src/voice/r4/scenes.tsx), three looks. */}
      <Storyboard id="R4DirA" name="Round 4 · Ember · direction" component={R4DirA} layout={{ x: 0, y: 16300 }} />
      <Storyboard id="R4ARest" name="A4 · Resting" component={R4ARest} layout={{ x: 1600, y: 16300 }} />
      <Storyboard id="R4AListening" name="A4 · Listening" component={R4AListening} layout={{ x: 3200, y: 16300 }} />
      <Storyboard id="R4AWorking" name="A4 · Working" component={R4AWorking} layout={{ x: 4800, y: 16300 }} />
      <Storyboard id="R4AReadback" name="A4 · Reading back" component={R4AReadback} layout={{ x: 6400, y: 16300 }} />
      <Storyboard id="R4AYourTurn" name="A4 · Your turn" component={R4AYourTurn} layout={{ x: 1600, y: 17400 }} />
      <Storyboard id="R4AChanging" name="A4 · Changing only the time" component={R4AChanging} layout={{ x: 3200, y: 17400 }} />
      <Storyboard id="R4AChanged" name="A4 · Changed, new yes needed" component={R4AChanged} layout={{ x: 4800, y: 17400 }} />
      <Storyboard id="R4ANotAYes" name="A4 · Maybe later, draft kept" component={R4ANotAYes} layout={{ x: 6400, y: 17400 }} />
      <Storyboard id="R4ANotSure" name="A4 · Not sure it was you" component={R4ANotSure} layout={{ x: 1600, y: 18500 }} />
      <Storyboard id="R4ASending" name="A4 · Sending, stop window" component={R4ASending} layout={{ x: 3200, y: 18500 }} />
      <Storyboard id="R4ADelivered" name="A4 · Delivered" component={R4ADelivered} layout={{ x: 4800, y: 18500 }} />
      <Storyboard id="R4AFailed" name="A4 · Didn't reach Sam" component={R4AFailed} layout={{ x: 6400, y: 18500 }} />
      <Storyboard id="R4AMorning" name="A4 · Morning brief" component={R4AMorning} layout={{ x: 1600, y: 19600 }} />
      <Storyboard id="R4ACrossCheck" name="A4 · Cross-check" component={R4ACrossCheck} layout={{ x: 3200, y: 19600 }} />
      <Storyboard id="R4APayment" name="A4 · Payment, proof it’s you" component={R4APayment} layout={{ x: 4800, y: 19600 }} />
      <Storyboard id="R4AAway" name="A4 · Away, ask on phone" component={R4AAway} layout={{ x: 6400, y: 19600 }} />
      <Storyboard id="R4DirB" name="Round 4 · Console · direction" component={R4DirB} layout={{ x: 0, y: 20800 }} />
      <Storyboard id="R4BRest" name="B4 · Resting" component={R4BRest} layout={{ x: 1600, y: 20800 }} />
      <Storyboard id="R4BListening" name="B4 · Listening" component={R4BListening} layout={{ x: 3200, y: 20800 }} />
      <Storyboard id="R4BWorking" name="B4 · Working" component={R4BWorking} layout={{ x: 4800, y: 20800 }} />
      <Storyboard id="R4BReadback" name="B4 · Reading back" component={R4BReadback} layout={{ x: 6400, y: 20800 }} />
      <Storyboard id="R4BYourTurn" name="B4 · Your turn" component={R4BYourTurn} layout={{ x: 1600, y: 21900 }} />
      <Storyboard id="R4BChanging" name="B4 · Changing only the time" component={R4BChanging} layout={{ x: 3200, y: 21900 }} />
      <Storyboard id="R4BChanged" name="B4 · Changed, new yes needed" component={R4BChanged} layout={{ x: 4800, y: 21900 }} />
      <Storyboard id="R4BNotAYes" name="B4 · Maybe later, draft kept" component={R4BNotAYes} layout={{ x: 6400, y: 21900 }} />
      <Storyboard id="R4BNotSure" name="B4 · Not sure it was you" component={R4BNotSure} layout={{ x: 1600, y: 23000 }} />
      <Storyboard id="R4BSending" name="B4 · Sending, stop window" component={R4BSending} layout={{ x: 3200, y: 23000 }} />
      <Storyboard id="R4BDelivered" name="B4 · Delivered" component={R4BDelivered} layout={{ x: 4800, y: 23000 }} />
      <Storyboard id="R4BFailed" name="B4 · Didn't reach Sam" component={R4BFailed} layout={{ x: 6400, y: 23000 }} />
      <Storyboard id="R4BMorning" name="B4 · Morning brief" component={R4BMorning} layout={{ x: 1600, y: 24100 }} />
      <Storyboard id="R4BCrossCheck" name="B4 · Cross-check" component={R4BCrossCheck} layout={{ x: 3200, y: 24100 }} />
      <Storyboard id="R4BPayment" name="B4 · Payment, proof it’s you" component={R4BPayment} layout={{ x: 4800, y: 24100 }} />
      <Storyboard id="R4BAway" name="B4 · Away, ask on phone" component={R4BAway} layout={{ x: 6400, y: 24100 }} />
      <Storyboard id="R4DirC" name="Round 4 · Daylight · direction" component={R4DirC} layout={{ x: 0, y: 25300 }} />
      <Storyboard id="R4CRest" name="C4 · Resting" component={R4CRest} layout={{ x: 1600, y: 25300 }} />
      <Storyboard id="R4CListening" name="C4 · Listening" component={R4CListening} layout={{ x: 3200, y: 25300 }} />
      <Storyboard id="R4CWorking" name="C4 · Working" component={R4CWorking} layout={{ x: 4800, y: 25300 }} />
      <Storyboard id="R4CReadback" name="C4 · Reading back" component={R4CReadback} layout={{ x: 6400, y: 25300 }} />
      <Storyboard id="R4CYourTurn" name="C4 · Your turn" component={R4CYourTurn} layout={{ x: 1600, y: 26400 }} />
      <Storyboard id="R4CChanging" name="C4 · Changing only the time" component={R4CChanging} layout={{ x: 3200, y: 26400 }} />
      <Storyboard id="R4CChanged" name="C4 · Changed, new yes needed" component={R4CChanged} layout={{ x: 4800, y: 26400 }} />
      <Storyboard id="R4CNotAYes" name="C4 · Maybe later, draft kept" component={R4CNotAYes} layout={{ x: 6400, y: 26400 }} />
      <Storyboard id="R4CNotSure" name="C4 · Not sure it was you" component={R4CNotSure} layout={{ x: 1600, y: 27500 }} />
      <Storyboard id="R4CSending" name="C4 · Sending, stop window" component={R4CSending} layout={{ x: 3200, y: 27500 }} />
      <Storyboard id="R4CDelivered" name="C4 · Delivered" component={R4CDelivered} layout={{ x: 4800, y: 27500 }} />
      <Storyboard id="R4CFailed" name="C4 · Didn't reach Sam" component={R4CFailed} layout={{ x: 6400, y: 27500 }} />
      <Storyboard id="R4CMorning" name="C4 · Morning brief" component={R4CMorning} layout={{ x: 1600, y: 28600 }} />
      <Storyboard id="R4CCrossCheck" name="C4 · Cross-check" component={R4CCrossCheck} layout={{ x: 3200, y: 28600 }} />
      <Storyboard id="R4CPayment" name="C4 · Payment, proof it’s you" component={R4CPayment} layout={{ x: 4800, y: 28600 }} />
      <Storyboard id="R4CAway" name="C4 · Away, ask on phone" component={R4CAway} layout={{ x: 6400, y: 28600 }} />

      {/* Round 5 · Signature. Brand pass from a Mobbin study of the category: VOICE is a line, not an orb (src/voice/r5). */}
      <Storyboard id="R5Landscape" name="Round 5 · Signature · what the category does" component={R5Landscape} layout={{ x: 0, y: 30000 }} />
      <Storyboard id="R5Identity" name="Round 5 · Signature · identity (current: see client review)" component={R5Identity} layout={{ x: 0, y: 31100 }} />
      <Storyboard id="R5Rest" name="5 · Resting" component={R5Rest} layout={{ x: 1600, y: 30000 }} />
      <Storyboard id="R5Listening" name="5 · Listening" component={R5Listening} layout={{ x: 3200, y: 30000 }} />
      <Storyboard id="R5Working" name="5 · Working" component={R5Working} layout={{ x: 4800, y: 30000 }} />
      <Storyboard id="R5Readback" name="5 · Reading back" component={R5Readback} layout={{ x: 6400, y: 30000 }} />
      <Storyboard id="R5YourTurn" name="5 · Your turn" component={R5YourTurn} layout={{ x: 1600, y: 31100 }} />
      <Storyboard id="R5Changing" name="5 · Changing only the time" component={R5Changing} layout={{ x: 3200, y: 31100 }} />
      <Storyboard id="R5Changed" name="5 · Changed, new yes needed" component={R5Changed} layout={{ x: 4800, y: 31100 }} />
      <Storyboard id="R5NotAYes" name="5 · Maybe later, draft kept" component={R5NotAYes} layout={{ x: 6400, y: 31100 }} />
      <Storyboard id="R5NotSure" name="5 · Not sure it was you" component={R5NotSure} layout={{ x: 1600, y: 32200 }} />
      <Storyboard id="R5Sending" name="5 · Sending, stop window" component={R5Sending} layout={{ x: 3200, y: 32200 }} />
      <Storyboard id="R5Delivered" name="5 · Delivered" component={R5Delivered} layout={{ x: 4800, y: 32200 }} />
      <Storyboard id="R5Failed" name="5 · Didn't reach Sam" component={R5Failed} layout={{ x: 6400, y: 32200 }} />
      <Storyboard id="R5Morning" name="5 · Morning brief" component={R5Morning} layout={{ x: 1600, y: 33300 }} />
      <Storyboard id="R5CrossCheck" name="5 · Cross-check" component={R5CrossCheck} layout={{ x: 3200, y: 33300 }} />
      <Storyboard id="R5Payment" name="5 · Payment, proof it’s you" component={R5Payment} layout={{ x: 4800, y: 33300 }} />
      <Storyboard id="R5Away" name="5 · Away, ask on phone" component={R5Away} layout={{ x: 6400, y: 33300 }} />
    </Canvas>
  );
}
