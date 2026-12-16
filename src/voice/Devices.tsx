import "./voice.css";
import { R5Phone, R5Watch } from "./r5/Devices";

export type PhoneScreen = "lockYourTurn" | "approve" | "lockDelivered";

/* Every device in every round renders the hardware-accurate iPhone 16 Pro and Apple Watch
   Series 10 mockups. "auto" takes each round's own finish, colour and typeface from the screen
   it sits in (Read-back, Ember, Console graphite or Daylight). */
export function Phone({ screen }: { screen: PhoneScreen }) {
  const map = { lockYourTurn: "lock", approve: "approve", lockDelivered: "lockDelivered" } as const;
  return <R5Phone screen={map[screen]} look="auto" />;
}

export type WatchScreen = "approve" | "wasThatYou" | "check" | "delivered";

export function Watch({ screen }: { screen: WatchScreen }) {
  return <R5Watch screen={screen} look="auto" />;
}
