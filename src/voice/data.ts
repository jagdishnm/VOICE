/** Sample content for the Sam flow, aligned with the team's own explorations. One source for every screen. */
export const SAM = {
  name: "Sam Whitfield",
  initials: "SW",
  greeting: "Hi Sam,",
  body: "Tuesday works. Let’s meet at 10 in my office.",
  bodyChanged: ["Tuesday works. Let’s meet at ", "10", "11", " in my office."] as const,
  attachLine: "I’ve attached the signed letter so you have it before we talk.",
  signoff: "Brent",
  letter: "Hi Sam, Tuesday works. Let’s meet at 10 in my office. I’ve attached the signed letter so you have it before we talk. Brent",
  attachment: "Signed letter to the board, PDF, 2 pages",
  folder: "01 Executive Office / Correspondence",
} as const;

/** The morning, as the team framed it: decisions first, then what to know, then what can wait. */
export const MORNING = {
  date: "Tue, Dec 15 · 8:30 am MST",
  mood: "A light day",
  decisions: [
    { initials: "SW", name: "Sam Whitfield", what: "Waiting for your reply. I’ve prepared it.", say: "Start with Sam" },
    { initials: "ML", name: "Maria Lopez", what: "Needs your approval on the March budget.", say: "Ask about Maria" },
  ],
  today: [
    { t: "9:30", h: 9.5, what: "Physio with Dana" },
    { t: "11:00", h: 11, what: "Board prep with Sam" },
    { t: "2:00", h: 14, what: "Call with Dr. Patel" },
  ],
  canWait: [
    { what: "Priya: dinner on Friday?", when: "Can wait until later" },
    { what: "Refill your prescription", when: "By Thursday" },
    { what: "Jo’s birthday", when: "Saturday" },
  ],
} as const;
