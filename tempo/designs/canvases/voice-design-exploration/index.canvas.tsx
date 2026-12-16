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
      <Storyboard id="VoiceConcepts" name="Archive · Voice concepts · one per variation" component={VoiceConcepts} layout={{ x: 8000, y: 0 }} />

      <Storyboard id="DirA" name="Round 1 · Read-back · direction" component={DirA} layout={{ x: 0, y: 1100 }} />
      <Storyboard id="Rest" name="1 Read-back ·Resting" component={Rest} layout={{ x: 1600, y: 1100 }} />
      <Storyboard id="Listening" name="1 Read-back ·Listening" component={Listening} layout={{ x: 3200, y: 1100 }} />
      <Storyboard id="Working" name="1 Read-back ·Working" component={Working} layout={{ x: 4800, y: 1100 }} />
      <Storyboard id="ReadBack" name="1 Read-back ·Reading back" component={ReadBack} layout={{ x: 6400, y: 1100 }} />
      <Storyboard id="YourTurn" name="1 Read-back ·Your turn" component={YourTurn} layout={{ x: 1600, y: 2200 }} />
      <Storyboard id="Changing" name="1 Read-back ·Changing only the time" component={Changing} layout={{ x: 3200, y: 2200 }} />
      <Storyboard id="Changed" name="1 Read-back ·Changed, new yes needed" component={Changed} layout={{ x: 4800, y: 2200 }} />
      <Storyboard id="NotAYes" name="1 Read-back ·Maybe later, draft kept" component={NotAYes} layout={{ x: 6400, y: 2200 }} />
      <Storyboard id="NotSure" name="1 Read-back ·Not sure it was you" component={NotSure} layout={{ x: 1600, y: 3300 }} />
      <Storyboard id="Sending" name="1 Read-back ·Sending, stop window" component={Sending} layout={{ x: 3200, y: 3300 }} />
      <Storyboard id="Delivered" name="1 Read-back ·Delivered" component={Delivered} layout={{ x: 4800, y: 3300 }} />
      <Storyboard id="Failed" name="1 Read-back ·Didn't reach Sam" component={Failed} layout={{ x: 6400, y: 3300 }} />
      <Storyboard id="MorningBrief" name="1 Read-back ·Morning brief" component={MorningBrief} layout={{ x: 1600, y: 4400 }} />
      <Storyboard id="CrossCheck" name="1 Read-back ·Cross-check" component={CrossCheck} layout={{ x: 3200, y: 4400 }} />
      <Storyboard id="Payment" name="1 Read-back ·Payment, proof it’s you" component={Payment} layout={{ x: 4800, y: 4400 }} />

      <Storyboard id="DirB" name="Round 2 · Runbook · direction" component={DirB} layout={{ x: 0, y: 5700 }} />
      <Storyboard id="BRest" name="2 Runbook ·Resting" component={BRest} layout={{ x: 1600, y: 5700 }} />
      <Storyboard id="BListening" name="2 Runbook ·Listening" component={BListening} layout={{ x: 3200, y: 5700 }} />
      <Storyboard id="BWorking" name="2 Runbook ·Working" component={BWorking} layout={{ x: 4800, y: 5700 }} />
      <Storyboard id="BReadBack" name="2 Runbook ·Reading back" component={BReadBack} layout={{ x: 6400, y: 5700 }} />
      <Storyboard id="BYourTurn" name="2 Runbook ·Your turn" component={BYourTurn} layout={{ x: 1600, y: 6800 }} />
      <Storyboard id="BChanging" name="2 Runbook ·Changing only the time" component={BChanging} layout={{ x: 3200, y: 6800 }} />
      <Storyboard id="BChanged" name="2 Runbook ·Changed, new yes needed" component={BChanged} layout={{ x: 4800, y: 6800 }} />
      <Storyboard id="BNotAYes" name="2 Runbook ·Maybe later, draft kept" component={BNotAYes} layout={{ x: 6400, y: 6800 }} />
      <Storyboard id="BNotSure" name="2 Runbook ·Not sure it was you" component={BNotSure} layout={{ x: 1600, y: 7900 }} />
      <Storyboard id="BSending" name="2 Runbook ·Sending, stop window" component={BSending} layout={{ x: 3200, y: 7900 }} />
      <Storyboard id="BDelivered" name="2 Runbook ·Delivered" component={BDelivered} layout={{ x: 4800, y: 7900 }} />
      <Storyboard id="BFailed" name="2 Runbook ·Didn't reach Sam" component={BFailed} layout={{ x: 6400, y: 7900 }} />
      <Storyboard id="BMorningBrief" name="2 Runbook ·Morning brief" component={BMorningBrief} layout={{ x: 1600, y: 9000 }} />
      <Storyboard id="BCrossCheck" name="2 Runbook ·Cross-check" component={BCrossCheck} layout={{ x: 3200, y: 9000 }} />
      <Storyboard id="BPayment" name="2 Runbook ·Payment, proof it’s you" component={BPayment} layout={{ x: 4800, y: 9000 }} />

      <Storyboard id="DirC" name="Round 3 · Envoy · direction" component={DirC} layout={{ x: 0, y: 10300 }} />
      <Storyboard id="CRest" name="3 Envoy ·Resting" component={CRest} layout={{ x: 1600, y: 10300 }} />
      <Storyboard id="CListening" name="3 Envoy ·Listening" component={CListening} layout={{ x: 3200, y: 10300 }} />
      <Storyboard id="CWorking" name="3 Envoy ·Working" component={CWorking} layout={{ x: 4800, y: 10300 }} />
      <Storyboard id="CReadBack" name="3 Envoy ·Reading back" component={CReadBack} layout={{ x: 6400, y: 10300 }} />
      <Storyboard id="CYourTurn" name="3 Envoy ·Your turn" component={CYourTurn} layout={{ x: 1600, y: 11400 }} />
      <Storyboard id="CChanging" name="3 Envoy ·Changing only the time" component={CChanging} layout={{ x: 3200, y: 11400 }} />
      <Storyboard id="CChanged" name="3 Envoy ·Changed, new yes needed" component={CChanged} layout={{ x: 4800, y: 11400 }} />
      <Storyboard id="CNotAYes" name="3 Envoy ·Maybe later, draft kept" component={CNotAYes} layout={{ x: 6400, y: 11400 }} />
      <Storyboard id="CNotSure" name="3 Envoy ·Not sure it was you" component={CNotSure} layout={{ x: 1600, y: 12500 }} />
      <Storyboard id="CSending" name="3 Envoy ·Sending, stop window" component={CSending} layout={{ x: 3200, y: 12500 }} />
      <Storyboard id="CDelivered" name="3 Envoy ·Delivered" component={CDelivered} layout={{ x: 4800, y: 12500 }} />
      <Storyboard id="CFailed" name="3 Envoy ·Didn't reach Sam" component={CFailed} layout={{ x: 6400, y: 12500 }} />
      <Storyboard id="CMorningBrief" name="3 Envoy ·Morning brief" component={CMorningBrief} layout={{ x: 1600, y: 13600 }} />
      <Storyboard id="CCrossCheck" name="3 Envoy ·Cross-check" component={CCrossCheck} layout={{ x: 3200, y: 13600 }} />
      <Storyboard id="CPayment" name="3 Envoy ·Payment, proof it’s you" component={CPayment} layout={{ x: 4800, y: 13600 }} />

      <Storyboard id="PhoneLockYourTurn" name="1–3 · iPhone ·waiting for your yes" component={PhoneLockYourTurn} layout={{ x: 0, y: 14900 }} />
      <Storyboard id="PhoneApprove" name="1–3 · iPhone ·read and approve" component={PhoneApprove} layout={{ x: 553, y: 14900 }} />
      <Storyboard id="PhoneLockDelivered" name="1–3 · iPhone ·delivered" component={PhoneLockDelivered} layout={{ x: 1106, y: 14900 }} />
      <Storyboard id="WatchApprove" name="1–3 · Watch ·approve" component={WatchApprove} layout={{ x: 1700, y: 14900 }} />
      <Storyboard id="WatchWasThatYou" name="1–3 · Watch ·was that you?" component={WatchWasThatYou} layout={{ x: 2084, y: 14900 }} />
      <Storyboard id="WatchDelivered" name="1–3 · Watch ·delivered" component={WatchDelivered} layout={{ x: 2468, y: 14900 }} />

      {/* Round 4 · the team's three visual languages pushed further: one scene model (src/voice/r4/scenes.tsx), three looks. */}
      <Storyboard id="R4DirA" name="Round 4 · Ember · direction" component={R4DirA} layout={{ x: 0, y: 16300 }} />
      <Storyboard id="R4ARest" name="4 Ember ·Resting" component={R4ARest} layout={{ x: 1600, y: 16300 }} />
      <Storyboard id="R4AListening" name="4 Ember ·Listening" component={R4AListening} layout={{ x: 3200, y: 16300 }} />
      <Storyboard id="R4AWorking" name="4 Ember ·Working" component={R4AWorking} layout={{ x: 4800, y: 16300 }} />
      <Storyboard id="R4AReadback" name="4 Ember ·Reading back" component={R4AReadback} layout={{ x: 6400, y: 16300 }} />
      <Storyboard id="R4AYourTurn" name="4 Ember ·Your turn" component={R4AYourTurn} layout={{ x: 1600, y: 17400 }} />
      <Storyboard id="R4AChanging" name="4 Ember ·Changing only the time" component={R4AChanging} layout={{ x: 3200, y: 17400 }} />
      <Storyboard id="R4AChanged" name="4 Ember ·Changed, new yes needed" component={R4AChanged} layout={{ x: 4800, y: 17400 }} />
      <Storyboard id="R4ANotAYes" name="4 Ember ·Maybe later, draft kept" component={R4ANotAYes} layout={{ x: 6400, y: 17400 }} />
      <Storyboard id="R4ANotSure" name="4 Ember ·Not sure it was you" component={R4ANotSure} layout={{ x: 1600, y: 18500 }} />
      <Storyboard id="R4ASending" name="4 Ember ·Sending, stop window" component={R4ASending} layout={{ x: 3200, y: 18500 }} />
      <Storyboard id="R4ADelivered" name="4 Ember ·Delivered" component={R4ADelivered} layout={{ x: 4800, y: 18500 }} />
      <Storyboard id="R4AFailed" name="4 Ember ·Didn't reach Sam" component={R4AFailed} layout={{ x: 6400, y: 18500 }} />
      <Storyboard id="R4AMorning" name="4 Ember ·Morning brief" component={R4AMorning} layout={{ x: 1600, y: 19600 }} />
      <Storyboard id="R4ACrossCheck" name="4 Ember ·Cross-check" component={R4ACrossCheck} layout={{ x: 3200, y: 19600 }} />
      <Storyboard id="R4APayment" name="4 Ember ·Payment, proof it’s you" component={R4APayment} layout={{ x: 4800, y: 19600 }} />
      <Storyboard id="R4AAway" name="4 Ember ·Away, ask on phone" component={R4AAway} layout={{ x: 6400, y: 19600 }} />
      <Storyboard id="R4DirB" name="Round 4 · Console · direction" component={R4DirB} layout={{ x: 0, y: 20800 }} />
      <Storyboard id="R4BRest" name="4 Console ·Resting" component={R4BRest} layout={{ x: 1600, y: 20800 }} />
      <Storyboard id="R4BListening" name="4 Console ·Listening" component={R4BListening} layout={{ x: 3200, y: 20800 }} />
      <Storyboard id="R4BWorking" name="4 Console ·Working" component={R4BWorking} layout={{ x: 4800, y: 20800 }} />
      <Storyboard id="R4BReadback" name="4 Console ·Reading back" component={R4BReadback} layout={{ x: 6400, y: 20800 }} />
      <Storyboard id="R4BYourTurn" name="4 Console ·Your turn" component={R4BYourTurn} layout={{ x: 1600, y: 21900 }} />
      <Storyboard id="R4BChanging" name="4 Console ·Changing only the time" component={R4BChanging} layout={{ x: 3200, y: 21900 }} />
      <Storyboard id="R4BChanged" name="4 Console ·Changed, new yes needed" component={R4BChanged} layout={{ x: 4800, y: 21900 }} />
      <Storyboard id="R4BNotAYes" name="4 Console ·Maybe later, draft kept" component={R4BNotAYes} layout={{ x: 6400, y: 21900 }} />
      <Storyboard id="R4BNotSure" name="4 Console ·Not sure it was you" component={R4BNotSure} layout={{ x: 1600, y: 23000 }} />
      <Storyboard id="R4BSending" name="4 Console ·Sending, stop window" component={R4BSending} layout={{ x: 3200, y: 23000 }} />
      <Storyboard id="R4BDelivered" name="4 Console ·Delivered" component={R4BDelivered} layout={{ x: 4800, y: 23000 }} />
      <Storyboard id="R4BFailed" name="4 Console ·Didn't reach Sam" component={R4BFailed} layout={{ x: 6400, y: 23000 }} />
      <Storyboard id="R4BMorning" name="4 Console ·Morning brief" component={R4BMorning} layout={{ x: 1600, y: 24100 }} />
      <Storyboard id="R4BCrossCheck" name="4 Console ·Cross-check" component={R4BCrossCheck} layout={{ x: 3200, y: 24100 }} />
      <Storyboard id="R4BPayment" name="4 Console ·Payment, proof it’s you" component={R4BPayment} layout={{ x: 4800, y: 24100 }} />
      <Storyboard id="R4BAway" name="4 Console ·Away, ask on phone" component={R4BAway} layout={{ x: 6400, y: 24100 }} />
      <Storyboard id="R4DirC" name="Round 4 · Daylight · direction" component={R4DirC} layout={{ x: 0, y: 25300 }} />
      <Storyboard id="R4CRest" name="4 Daylight ·Resting" component={R4CRest} layout={{ x: 1600, y: 25300 }} />
      <Storyboard id="R4CListening" name="4 Daylight ·Listening" component={R4CListening} layout={{ x: 3200, y: 25300 }} />
      <Storyboard id="R4CWorking" name="4 Daylight ·Working" component={R4CWorking} layout={{ x: 4800, y: 25300 }} />
      <Storyboard id="R4CReadback" name="4 Daylight ·Reading back" component={R4CReadback} layout={{ x: 6400, y: 25300 }} />
      <Storyboard id="R4CYourTurn" name="4 Daylight ·Your turn" component={R4CYourTurn} layout={{ x: 1600, y: 26400 }} />
      <Storyboard id="R4CChanging" name="4 Daylight ·Changing only the time" component={R4CChanging} layout={{ x: 3200, y: 26400 }} />
      <Storyboard id="R4CChanged" name="4 Daylight ·Changed, new yes needed" component={R4CChanged} layout={{ x: 4800, y: 26400 }} />
      <Storyboard id="R4CNotAYes" name="4 Daylight ·Maybe later, draft kept" component={R4CNotAYes} layout={{ x: 6400, y: 26400 }} />
      <Storyboard id="R4CNotSure" name="4 Daylight ·Not sure it was you" component={R4CNotSure} layout={{ x: 1600, y: 27500 }} />
      <Storyboard id="R4CSending" name="4 Daylight ·Sending, stop window" component={R4CSending} layout={{ x: 3200, y: 27500 }} />
      <Storyboard id="R4CDelivered" name="4 Daylight ·Delivered" component={R4CDelivered} layout={{ x: 4800, y: 27500 }} />
      <Storyboard id="R4CFailed" name="4 Daylight ·Didn't reach Sam" component={R4CFailed} layout={{ x: 6400, y: 27500 }} />
      <Storyboard id="R4CMorning" name="4 Daylight ·Morning brief" component={R4CMorning} layout={{ x: 1600, y: 28600 }} />
      <Storyboard id="R4CCrossCheck" name="4 Daylight ·Cross-check" component={R4CCrossCheck} layout={{ x: 3200, y: 28600 }} />
      <Storyboard id="R4CPayment" name="4 Daylight ·Payment, proof it’s you" component={R4CPayment} layout={{ x: 4800, y: 28600 }} />
      <Storyboard id="R4CAway" name="4 Daylight ·Away, ask on phone" component={R4CAway} layout={{ x: 6400, y: 28600 }} />

      {/* Round 5 · Signature. Brand pass from a Mobbin study of the category: VOICE is a line, not an orb (src/voice/r5). */}
      <Storyboard id="R5Landscape" name="Round 5 · Signature · what the category does" component={R5Landscape} layout={{ x: 0, y: 30000 }} />
      <Storyboard id="R5Identity" name="Round 5 · Signature · identity (current: see client review)" component={R5Identity} layout={{ x: 0, y: 31100 }} />
      <Storyboard id="R5Rest" name="5 Signature ·Resting" component={R5Rest} layout={{ x: 1600, y: 30000 }} />
      <Storyboard id="R5Listening" name="5 Signature ·Listening" component={R5Listening} layout={{ x: 3200, y: 30000 }} />
      <Storyboard id="R5Working" name="5 Signature ·Working" component={R5Working} layout={{ x: 4800, y: 30000 }} />
      <Storyboard id="R5Readback" name="5 Signature ·Reading back" component={R5Readback} layout={{ x: 6400, y: 30000 }} />
      <Storyboard id="R5YourTurn" name="5 Signature ·Your turn" component={R5YourTurn} layout={{ x: 1600, y: 31100 }} />
      <Storyboard id="R5Changing" name="5 Signature ·Changing only the time" component={R5Changing} layout={{ x: 3200, y: 31100 }} />
      <Storyboard id="R5Changed" name="5 Signature ·Changed, new yes needed" component={R5Changed} layout={{ x: 4800, y: 31100 }} />
      <Storyboard id="R5NotAYes" name="5 Signature ·Maybe later, draft kept" component={R5NotAYes} layout={{ x: 6400, y: 31100 }} />
      <Storyboard id="R5NotSure" name="5 Signature ·Not sure it was you" component={R5NotSure} layout={{ x: 1600, y: 32200 }} />
      <Storyboard id="R5Sending" name="5 Signature ·Sending, stop window" component={R5Sending} layout={{ x: 3200, y: 32200 }} />
      <Storyboard id="R5Delivered" name="5 Signature ·Delivered" component={R5Delivered} layout={{ x: 4800, y: 32200 }} />
      <Storyboard id="R5Failed" name="5 Signature ·Didn't reach Sam" component={R5Failed} layout={{ x: 6400, y: 32200 }} />
      <Storyboard id="R5Morning" name="5 Signature ·Morning brief" component={R5Morning} layout={{ x: 1600, y: 33300 }} />
      <Storyboard id="R5CrossCheck" name="5 Signature ·Cross-check" component={R5CrossCheck} layout={{ x: 3200, y: 33300 }} />
      <Storyboard id="R5Payment" name="5 Signature ·Payment, proof it’s you" component={R5Payment} layout={{ x: 4800, y: 33300 }} />
      <Storyboard id="R5Away" name="5 Signature ·Away, ask on phone" component={R5Away} layout={{ x: 6400, y: 33300 }} />
    </Canvas>
  );
}
