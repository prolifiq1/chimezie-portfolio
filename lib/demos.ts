// Interactive walkthroughs built from the real product screens.
// Every coordinate is a percentage of the screen's WIDTH, on both axes.

export type Values = {
  amount: number; // Invester order, USD
  usd: string; // Bitpowr stake, USD
  resource: "Bandwidth" | "Energy";
  price: [number, number];
  beds: [number, number];
  fund: string; // CredPal card funding, USD
  label: string; // Hydrogen terminal label
  contactless: boolean;
  tour: boolean;
};

export const initialValues: Values = {
  amount: 200.67,
  usd: "23",
  resource: "Bandwidth",
  price: [1000, 4000],
  beds: [1, 3],
  fund: "",
  label: "",
  contactless: false,
  tour: false,
};

export type Rect = [x0: number, y0: number, x1: number, y1: number];

export type Text = {
  x: number;
  y: number; // vertical centre
  size: number;
  color: string;
  align?: "left" | "center" | "right";
  weight?: number;
  text: string | ((v: Values) => string);
};

export type Spot = {
  r: Rect;
  label: string;
  /** Moves to another step once every field on this step is filled. */
  to?: string;
  /** Types this text into the field. */
  fill?: Omit<Text, "text"> & { text: string };
  /** Uncovers the same area of the step's `filled` image. */
  reveal?: boolean;
  /** Runs an upload bar, then shows the whole `filled` image. */
  upload?: boolean;
  /** An optional side path, skipped by "Watch it". */
  side?: boolean;
  /** Sits on the fixed bar at the bottom of a scrolling screen. */
  onBar?: boolean;
  ready?: (v: Values) => boolean;
  set?: Partial<Values>;
};

export type Widget = "chart" | "chips" | "sliders" | "keypad" | "stake" | "bars" | "label" | "terminal";

export type Step = {
  id: string;
  img: string;
  h: number; // image height
  filled?: string;
  enter?: "push" | "fade" | "sheet";
  title: string;
  note: string | ((v: Values) => string);
  spots: Spot[];
  texts?: Text[];
  widget?: Widget;
  /** Value changes "Watch it" plays before it taps. */
  auto?: Partial<Values>[];
  bar?: { img: string; h: number };
  side?: boolean;
  /** Camera on wide screens: visible width, left edge, fixed top edge. */
  wide?: { w: number; x: number; y?: number };
  /** Camera on phones: visible width and centre. */
  narrow?: { w: number; at?: [number, number] };
};

export type Demo = { device: "phone" | "desktop"; headline: string; intro: string; steps: Step[] };

const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const AFRM_PRICE = 18.2;
export const CASH_BALANCE = 1908;
export const NAIRA_RATE = 1481;
const shares = (v: Values) => (v.amount / AFRM_PRICE).toFixed(4);
export const toTrx = (usd: string) => (Number(usd) || 0) * (245.567896 / 23);

const claimCam = { wide: { w: 86, x: 14 }, narrow: { w: 48 } };
// Placeholder contact details stand in for the ones in the original mock-ups.
const kinPhone = "0800 000 0000";
const kinEmail = "blessing@example.com";
const review = ["20-04-1990", "Hospital", "Natural causes", "Joseph Chimezie", "Blessing James", "Spouse", kinPhone, kinEmail];
const save: Rect = [84.4, 77.9, 97.7, 81.8];

export const demos: Record<string, Demo> = {
  casava: {
    device: "desktop",
    headline: "File a claim, then see it from the insurer's side.",
    intro: "Fill the form by tapping each field, attach a certificate, and follow the claim into review.",
    steps: [
      {
        id: "incident", img: "casava-claim-1", filled: "casava-claim-1b", h: 83.91, ...claimCam,
        title: "Incident details",
        note: "Tap each field to fill it. Save & proceed stays switched off until the four answers are in.",
        spots: [
          { r: [20.1, 49, 57.5, 53.3], label: "Fill in date of death", reveal: true },
          { r: [59, 49, 96.2, 53.3], label: "Fill in place of death", reveal: true },
          { r: [20.1, 56.1, 57.5, 60.3], label: "Choose cause of death", reveal: true },
          { r: [59, 56.1, 96.2, 60.3], label: "Fill in attending physician", reveal: true },
          { r: save, label: "Save and proceed", to: "kin" },
        ],
      },
      {
        id: "kin", img: "casava-claim-2", h: 83.91, enter: "fade", ...claimCam,
        title: "Next of kin",
        note: "One topic per page. The bar at the top always says how much is left, and a draft can be saved at any point.",
        texts: [
          { x: 21.4, y: 58.3, size: 1, color: "#1a1a1a", text: kinPhone },
          { x: 60.1, y: 58.3, size: 1, color: "#1a1a1a", text: kinEmail },
        ],
        spots: [{ r: save, label: "Save and proceed", to: "extra" }],
      },
      {
        id: "extra", img: "casava-claim-3", h: 83.91, enter: "fade", ...claimCam,
        title: "Additional information",
        note: "Free text gets a page of its own, so it never slows down the answers that are required.",
        spots: [{ r: [84.4, 77.1, 97.7, 81.1], label: "Save and proceed", to: "docs" }],
      },
      {
        id: "docs", img: "casava-claim-4", filled: "casava-claim-4b", h: 105.27, enter: "fade", ...claimCam,
        title: "Documents",
        note: "Each document has its own named slot, so nobody has to guess what to send. Upload the death certificate.",
        spots: [
          { r: [20.1, 47.6, 96.2, 55.8], label: "Upload death certificate", upload: true },
          { r: [84.4, 89.2, 97.7, 93.1], label: "Save and proceed", to: "review" },
        ],
      },
      {
        id: "review", img: "casava-claim-5", h: 115, enter: "fade", ...claimCam,
        title: "Review and submit",
        note: "Everything entered is laid out for checking before the claim leaves the partner's hands.",
        texts: review.map((text, i) => ({ x: 94.95, y: 75.95 + i * 2.5, size: 0.95, color: "#1a1a1a", align: "right" as const, text })),
        spots: [{ r: [85.4, 109.6, 97.8, 113.6], label: "Submit claim", to: "track" }],
      },
      {
        id: "track", img: "casava-claim-6", h: 83.14, enter: "fade", ...claimCam,
        title: "Track progress",
        note: "Now an example from the insurer's side. Every stage of a claim sits on one timeline with its date and what happened.",
        spots: [{ r: [50.7, 75.4, 72.5, 79.2], label: "View claim details", to: "risk" }],
      },
      {
        id: "risk", img: "casava-claim-7", h: 71.95, enter: "fade", wide: { w: 86, x: 14, y: 8 }, narrow: { w: 48, at: [76, 38] },
        title: "Assess the risk",
        note: "The risk score sits next to the reasons behind it, so an adjuster can see why a claim was flagged.",
        spots: [],
      },
    ],
  },

  kaabo: {
    device: "phone",
    headline: "Find a home and apply for it.",
    intro: "Narrow the search, open a listing, book a tour if you like, then apply.",
    steps: [
      {
        id: "home", img: "kaabo-home", h: 216.67,
        title: "Start with intent",
        note: "Four plain choices instead of a crowded feed. Tap Browse Listings.",
        spots: [{ r: [51.7, 70, 96, 106], label: "Browse listings", to: "list" }],
      },
      {
        id: "list", img: "kaabo-list", h: 216.67, enter: "push",
        title: "See the matches",
        note: "Price, size and location can be compared without opening anything. Tap Refine to narrow it down.",
        spots: [{ r: [75, 45.5, 95.8, 56], label: "Refine search", to: "filter" }],
      },
      {
        id: "filter", img: "kaabo-filter", h: 216.67, enter: "sheet", widget: "sliders",
        title: "Refine the search",
        note: "Drag the handles. The exact values update above each slider, so you are never guessing at a position.",
        auto: [{ price: [800, 3600] }, { price: [600, 3000] }, { price: [500, 2500] }, { beds: [2, 3] }, { beds: [2, 4] }],
        spots: [{ r: [51.4, 192.8, 95.7, 205.6], label: "Apply filters", to: "found" }],
      },
      {
        id: "found", img: "kaabo-found", h: 228.31, enter: "fade",
        title: "Pick a place",
        note: "Move-in dates now show on each card. Open the first home.",
        spots: [{ r: [4.3, 64, 95.7, 143], label: "Open the first property", to: "detail" }],
      },
      {
        id: "detail", img: "kaabo-detail", h: 285.86, enter: "push", bar: { img: "kaabo-bar", h: 46.76 },
        title: "Check the details",
        note: (v) =>
          v.tour
            ? "Tour requested. You come back to the same listing, ready to apply."
            : "Scroll the listing. The two actions stay in reach the whole way down. Apply now, or schedule a tour first.",
        spots: [
          { r: [4, 3.4, 95.8, 16.8], label: "Apply now", to: "done", onBar: true },
          { r: [4, 20.4, 95.8, 33.2], label: "Schedule a tour", to: "tour", onBar: true, side: true },
        ],
      },
      {
        id: "tour", img: "kaabo-tour", h: 216.67, enter: "sheet", side: true,
        title: "Book a tour",
        note: "Only a date and a time are required. The message is optional and says so. Tap both fields.",
        spots: [
          { r: [4.4, 112.4, 95.7, 125.4], label: "Choose a date", fill: { text: "15/01/2027", x: 7.6, y: 118.9, size: 4.5, color: "#111" } },
          { r: [4.4, 138, 95.7, 151], label: "Choose a time", fill: { text: "10:30 AM", x: 7.6, y: 144.5, size: 4.5, color: "#111" } },
          { r: [4.4, 193, 95.7, 206], label: "Request tour", to: "detail", set: { tour: true } },
        ],
      },
      {
        id: "done", img: "kaabo-done", h: 216.67, enter: "push",
        title: "Application started",
        note: "A clear finish, a link to follow the application, and a one-tap way to say how it felt.",
        spots: [],
      },
    ],
  },

  bitpowr: {
    device: "desktop",
    headline: "Stake crypto like moving money between accounts.",
    intro: "Change the amount and watch the TRON value and the receipt follow.",
    steps: [
      {
        id: "dash", img: "bitpowr-dash", h: 88, wide: { w: 100, x: 0 }, narrow: { w: 56 },
        title: "Staking overview",
        note: "Balances first, then three actions named for what they do. Tap Stake.",
        spots: [{ r: [20, 25, 45.6, 29.4], label: "Stake", to: "stake" }],
      },
      {
        id: "stake", img: "bitpowr-stake", h: 81.68, enter: "fade", widget: "stake", wide: { w: 90, x: 5, y: 14 }, narrow: { w: 46, at: [50, 52] },
        title: "Choose an amount",
        note: "Type an amount in dollars and the TRON value updates as you go. Switch between Bandwidth and Energy too.",
        auto: [{ usd: "" }, { usd: "5" }, { usd: "50" }, { resource: "Energy" }],
        spots: [{ r: [58.6, 64.8, 67.5, 67.8], label: "Submit stake", to: "done", ready: (v) => toTrx(v.usd) > 0 }],
      },
      {
        id: "done", img: "bitpowr-done", h: 81.68, enter: "fade", wide: { w: 80, x: 10, y: 18 }, narrow: { w: 56, at: [48, 44] },
        title: "Plain confirmation",
        note: "The receipt repeats the amount and the address in one sentence, with one way forward.",
        spots: [{ r: [37.2, 45.2, 50.3, 48.4], label: "Go to dashboard", to: "back" }],
      },
      {
        id: "back", img: "bitpowr-dash", h: 88, enter: "fade", wide: { w: 100, x: 0, y: 20 }, narrow: { w: 60, at: [68, 56] },
        title: "Back in control",
        note: "Every stake is listed with its resource, amount and date, and Unstake is always on the row.",
        spots: [],
      },
    ],
  },

  hydrogen: {
    device: "desktop",
    headline: "Name a terminal so staff can find it.",
    intro: "Go from the merchant dashboard to a single POS terminal and give it a label of your own.",
    steps: [
      {
        id: "dash", img: "hydrogen-dash", h: 95, widget: "bars", wide: { w: 100, x: 0 }, narrow: { w: 62 },
        title: "Merchant dashboard",
        note: "Revenue across every terminal, with the two most common jobs above it. Tap Manage Terminal.",
        spots: [{ r: [19.2, 21.8, 58.1, 26.3], label: "Manage terminal", to: "terminal" }],
      },
      {
        id: "terminal", img: "hydrogen-terminal", h: 68.18, enter: "fade", wide: { w: 82, x: 18, y: 2 }, narrow: { w: 50 },
        title: "One terminal, one page",
        note: "This device has a serial number but no name yet. Tap the pencil beside Terminal label.",
        spots: [{ r: [62.4, 34.4, 66.2, 37.8], label: "Edit terminal label", to: "label" }],
      },
      {
        id: "label", img: "hydrogen-label", h: 68.18, enter: "fade", widget: "label", wide: { w: 60, x: 20, y: 15 }, narrow: { w: 36, at: [50, 34] },
        title: "Give it a name",
        note: "Type anything you like. The edit happens in place, so you never lose the terminal you were looking at.",
        auto: ["F", "Fr", "Fro", "Fron", "Front", "Front ", "Front t", "Front ti", "Front til", "Front till"].map((label) => ({ label })),
        spots: [{ r: [35, 39.1, 65.1, 42.6], label: "Change label", to: "saved", ready: (v) => v.label.trim().length > 0 }],
      },
      {
        id: "saved", img: "hydrogen-saved", h: 68.18, enter: "fade", widget: "terminal", wide: { w: 82, x: 18, y: 2 }, narrow: { w: 56, at: [72, 30] },
        title: "Saved where you left off",
        note: "Your label is on the terminal. Try the contactless switch in the Actions panel as well.",
        spots: [],
      },
    ],
  },

  credpal: {
    device: "phone",
    headline: "Get approved, then load a dollar card.",
    intro: "Set up credit, land in the shop, and fund a card using the keypad.",
    steps: [
      {
        id: "start", img: "credpal-start", h: 216.44,
        title: "One promise, two paths",
        note: "Shop now, pay later. New customers and returning ones each get one obvious button.",
        spots: [{ r: [5.2, 183, 48.4, 198], label: "Create account", to: "setup" }],
      },
      {
        id: "setup", img: "credpal-setup", h: 216.44, enter: "push",
        title: "Four details",
        note: "Tap each field to fill it. Salary day comes first because repayments are planned around it.",
        spots: [
          { r: [5, 60.6, 95, 74.6], label: "Fill in salary day", fill: { text: "25th of the month", x: 10, y: 67.8, size: 3.5, color: "#fff" } },
          { r: [5, 85, 95, 100], label: "Choose a bank", fill: { text: "Access Bank", x: 10, y: 92.6, size: 3.5, color: "#fff" } },
          { r: [5, 110.4, 95, 124.4], label: "Fill in account number", fill: { text: "0123456789", x: 10, y: 117.6, size: 3.5, color: "#fff" } },
          { r: [5, 134.8, 95, 148.8], label: "Fill in phone number", fill: { text: "0800 000 0000", x: 10, y: 142, size: 3.5, color: "#fff" } },
          { r: [5, 190.8, 95, 203.6], label: "Continue", to: "approved" },
        ],
      },
      {
        id: "approved", img: "credpal-approved", h: 216.44, enter: "push",
        title: "Approved",
        note: "The limit is stated straight away, with a choice to raise it or start spending.",
        spots: [{ r: [12.2, 156.3, 88, 168], label: "Spend now", to: "shop" }],
      },
      {
        id: "shop", img: "credpal-shop", h: 216.44, enter: "push",
        title: "Into the shop",
        note: "Familiar brands and the four-instalment offer lead the page. Open Cards from the bottom bar.",
        spots: [{ r: [80, 194.5, 98, 208], label: "Open cards", to: "card" }],
      },
      {
        id: "card", img: "credpal-card", h: 216.44, enter: "fade",
        title: "A card for global shops",
        note: "Three short reasons to want it, then one button. Tap Activate shopping card.",
        spots: [{ r: [13.8, 175.8, 86.2, 187.6], label: "Activate shopping card", to: "fund" }],
      },
      {
        id: "fund", img: "credpal-fund", h: 216.44, enter: "sheet", widget: "keypad",
        title: "Fund it",
        note: (v) => {
          const n = Number(v.fund) || 0;
          return n
            ? `${money(n)} plus the $2.00 activation fee is ₦${((n + 2) * NAIRA_RATE).toLocaleString("en-US")} at the rate on screen. The rate and the fee both show before you commit.`
            : "Type an amount on the keypad. The exchange rate and the fee both show before you commit.";
        },
        auto: [{ fund: "2" }, { fund: "25" }],
        spots: [],
      },
    ],
  },

  invester: {
    device: "phone",
    headline: "Read a stock, then own a piece of it.",
    intro: "Scrub the chart, choose how much to invest, and see the order add up.",
    steps: [
      {
        id: "home", img: "invester-home", h: 216.67,
        title: "Your money first",
        note: "The total and the week sit above everything else. Tap Markets.",
        spots: [{ r: [43, 192, 57, 206], label: "Open markets", to: "market" }],
      },
      {
        id: "market", img: "invester-market", h: 216.67, enter: "fade",
        title: "Scan the market",
        note: "Futures, sectors, then the day's gainers. Tap Affirm.",
        spots: [{ r: [6.2, 158.8, 93.7, 179.6], label: "Open Affirm Holdings", to: "stock" }],
      },
      {
        id: "stock", img: "invester-stock", h: 216.67, enter: "push", widget: "chart",
        title: "Read the price",
        note: "Slide along the chart to read any moment of the morning. The line turns red where the price drops away.",
        spots: [{ r: [6.4, 129, 47.9, 141.8], label: "Buy Affirm", to: "buy" }],
      },
      {
        id: "buy", img: "invester-buy", h: 216.67, enter: "push", widget: "chips",
        title: "Choose an amount",
        note: (v) => `Tap a share of your cash balance. ${money(v.amount)} buys ${shares(v)} shares of AFRM.`,
        auto: [{ amount: 190.8 }, { amount: 381.6 }],
        texts: [
          { x: 28.7, y: 98, size: 4.2, color: "#fff", weight: 600, text: "AFRM" },
          { x: 16, y: 131.2, size: 5.2, color: "#fff", weight: 600, text: (v) => v.amount.toFixed(2) },
          { x: 11.7, y: 145.4, size: 3.1, color: "#6d7685", text: `1 AFRM = ${money(AFRM_PRICE)}` },
        ],
        spots: [{ r: [6.4, 190.4, 93.8, 205.4], label: "Continue", to: "pay" }],
      },
      {
        id: "pay", img: "invester-pay", h: 216.67, enter: "sheet",
        title: "Pick a payment method",
        note: "Balances are shown beside each option, so you know what will work before you tap it.",
        spots: [{ r: [6.4, 118, 93.8, 138.6], label: "Pay with Stockxy wallet", to: "confirm" }],
      },
      {
        id: "confirm", img: "invester-confirm", h: 216.67, enter: "sheet",
        title: "Check the order",
        note: "Amount, shares and fee in one place. This is the last stop before money moves.",
        texts: [
          { x: 50, y: 102.6, size: 4.3, color: "#fff", weight: 600, align: "center", text: "AFRM Order Preview" },
          { x: 50, y: 110.4, size: 3.1, color: "#6d7685", align: "center", text: (v) => `Your order to buy ${money(v.amount)} of AFRM` },
          { x: 50, y: 115.4, size: 3.1, color: "#6d7685", align: "center", text: "is queued for market open." },
          { x: 86.1, y: 129, size: 3.1, color: "#fff", weight: 500, align: "right", text: (v) => money(v.amount) },
          { x: 86.1, y: 140.5, size: 3.1, color: "#fff", weight: 500, align: "right", text: shares },
          { x: 89.3, y: 166.6, size: 3.2, color: "#fff", weight: 500, align: "right", text: (v) => money(v.amount) },
        ],
        spots: [{ r: [10.4, 173.2, 89.4, 186], label: "Buy now", to: "done" }],
      },
      {
        id: "done", img: "invester-done", h: 216.67, enter: "push",
        title: "Order received",
        note: "It says what happened and what happens next, and the numbers match the ones you agreed to.",
        texts: [
          { x: 89.3, y: 108.4, size: 3.6, color: "#fff", weight: 500, align: "right", text: (v) => `${shares(v)} Shares` },
          { x: 89.3, y: 122.8, size: 3.6, color: "#fff", weight: 500, align: "right", text: (v) => money(v.amount) },
          { x: 89.3, y: 151.6, size: 3.6, color: "#fff", weight: 500, align: "right", text: (v) => money(v.amount) },
        ],
        spots: [{ r: [6.4, 190.4, 93.8, 205.4], label: "Back to portfolio", to: "portfolio" }],
      },
      {
        id: "portfolio", img: "invester-portfolio", h: 216.67, enter: "push",
        title: "Back to the bigger picture",
        note: "The journey ends at what you own, not at a receipt.",
        spots: [],
      },
    ],
  },
};
