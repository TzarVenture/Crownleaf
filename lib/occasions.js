// The home page "Shop by occasion" section, written once (components/OccasionShowcase.jsx and OccasionChapter.jsx).
//
// Four chapters, one per occasion: a scene on one side (alternating left and right), and on the other the title, a line
// and two buttons, "Enquire for Bulk Order" and "View the range". The scene assembles itself as the visitor scrolls: five products start
// scattered and glide into place. Employee Onboarding packs a fitted tray, Client Appreciation a gold-shred gift box,
// Work Anniversary a rattan basket and Reward & Recognition a pine tray with a handle.
// - slug: the catalogue category the occasion's button opens (/products?category=<slug>); shop: what the button says
//   after "Shop".
// - items: the five products, in the order they arrive. `pack(id, x, y, size, turn)` places one inside the scene's frame:
//   x and y are the product's centre and size its width, all counted in frame widths from the frame's top left corner;
//   turn is the angle in degrees it ends up at.
// - frame: the picture of the tray, box or basket the products are packed into (all four have the same 3:2 shape).
//   All four frames have the same shape, so every chapter has the same weight.
// Birthday and Thank You have no chapter of their own; they close the section as two cards (CLOSING). They have no
// categories of their own yet, so they borrow the closest existing ones (employee gifts and promotional gifts).
// Photos live in public/images/occasions/. To change one, replace the file with one of the same name and size.

// Every product that can appear. width and height are the picture's own size; href is where a click on it goes
// (left out: the occasion's own category).
const PRODUCTS = {
  "onboarding-diary": { label: "Diary", width: 731, height: 1124, href: "/products?category=journals" },
  "onboarding-bottle": { label: "Bottle", width: 365, height: 1180, href: "/products?category=drinkware" },
  "onboarding-mug": { label: "Mug", width: 564, height: 492, href: "/products?category=drinkware" },
  "onboarding-pen": { label: "Pen", width: 660, height: 72 },
  "onboarding-card": { label: "Welcome card", width: 592, height: 372 },
  "diary-tan": { label: "Leather diary", width: 361, height: 460, href: "/products?category=journals" },
  "tumbler-steel": { label: "Steel tumbler", width: 422, height: 388, href: "/products?category=drinkware" },
  "tin-tea": { label: "Tea tin", width: 338, height: 372 },
  "pen-fountain": { label: "Fountain pen", width: 367, height: 426 },
  "cardholder-brown": { label: "Card holder", width: 367, height: 243 },
  "clock-brass": { label: "Desk clock", width: 373, height: 372 },
  "flask-steel": { label: "Hip flask", width: 343, height: 428 },
  "wallet-brown": { label: "Wallet", width: 379, height: 298 },
  "mug-blue": { label: "Mug", width: 427, height: 326, href: "/products?category=drinkware" },
  "keychain-brown": { label: "Keychain", width: 181, height: 436 },
  "notebook-slate": { label: "Notebook", width: 342, height: 460, href: "/products?category=journals" },
  "tumbler-red": { label: "Tumbler", width: 433, height: 408, href: "/products?category=drinkware" },
  "medal-gold": { label: "Medal", width: 326, height: 460 },
  "pen-brass": { label: "Pen", width: 345, height: 361 },
  "voucher-cream": { label: "Gift voucher", width: 443, height: 287 },
  // Client Appreciation box (client-flask is the black travel mug)
  "client-flask": { label: "Travel mug", width: 600, height: 1134, href: "/products?category=drinkware" },
  "client-pouch": { label: "Zip organizer", width: 640, height: 754 },
  "client-jar-almond": { label: "Almonds", width: 520, height: 808 },
  "client-jar-cashew": { label: "Cashews", width: 520, height: 811 },
  "client-coffee": { label: "Instant coffee", width: 760, height: 471 },
  // Work Anniversary fitted black foam gift box (6 pieces)
  "gift-card": { label: "Gratitude card", width: 372, height: 900 },
  "gift-carvaan": { label: "Carvaan Mini+", width: 900, height: 469 },
  "gift-almonds": { label: "Roasted almonds", width: 588, height: 850 },
  "gift-flask": { label: "Borosil vacuum flask", width: 316, height: 900, href: "/products?category=drinkware" },
  "gift-stand": { label: "Desk phone stand", width: 900, height: 644 },
  "gift-cashews": { label: "Roasted cashews", width: 486, height: 850 },
  // Reward & Recognition kraft gift box (5 pieces)
  "recog-journal": { label: "Leather journal", width: 656, height: 900, href: "/products?category=journals" },
  "recog-candle": { label: "Scented soy candle", width: 667, height: 800 },
  "recog-card": { label: "Recognition card", width: 525, height: 900 },
  "recog-pen": { label: "Executive pen", width: 950, height: 210 },
  "recog-earbuds": { label: "Wireless earbuds", width: 750, height: 599 },
  // Client Appreciation copper box luxury hamper (8 pieces)
  "hamper-speaker": { label: "Carvaan Mini+", width: 483, height: 900 },
  "hamper-car": { label: "Collector model car", width: 900, height: 422 },
  "hamper-stand": { label: "Desk phone stand", width: 850, height: 833 },
  "hamper-cashews": { label: "Roasted cashews", width: 640, height: 800 },
  "hamper-almonds": { label: "Roasted almonds", width: 637, height: 800 },
  "hamper-coffee": { label: "Sleepy Owl coffee", width: 338, height: 900 },
  "hamper-mug": { label: "Bamboo travel mug", width: 569, height: 900, href: "/products?category=drinkware" },
  "hamper-bottle": { label: "Borosil vacuum flask", width: 335, height: 900, href: "/products?category=drinkware" },
};

const pack = (id, x, y, size, turn = 0) => ({ id, src: `/images/occasions/items/${id}.webp`, ...PRODUCTS[id], x, y, size, turn });

const TRAY = { src: "/images/occasions/onboarding-box.webp", width: 1600, height: 1076 };
// Previous Client Appreciation box preserved (see commented chapter below):
// const CLIENT_BOX = { src: "/images/occasions/client-box.webp", width: 1535, height: 1024 };
// Client Appreciation: landscape copper box with white tissue along top/bottom walls and ivory & gold shred
const CLIENT_COPPER_BOX = { src: "/images/occasions/client-copper-box.webp", width: 1413, height: 1086 };
const HAMPER_REST = [
  { x: 12, y: 23, turn: -7 },
  { x: 43, y: 11, turn: -4 },
  { x: 87, y: 16, turn: 8 },
  { x: 10, y: 58, turn: -6 },
  { x: 24, y: 78, turn: 6 },
  { x: 50, y: 72, turn: -5 },
  { x: 89, y: 49, turn: 7 },
  { x: 73, y: 72, turn: -6 },
];
// Work Anniversary: matte black die-cut foam insert box with six custom-fitted compartments
const ANNIV_FOAM_BOX = { src: "/images/occasions/reward-foam-box.webp", width: 1500, height: 818 };
const ANNIV_REST = [
  { x: 10, y: 40, turn: -6 },
  { x: 43, y: 11, turn: -4 },
  { x: 73, y: 11, turn: 6 },
  { x: 90, y: 30, turn: 7 },
  { x: 43, y: 74, turn: 5 },
  { x: 71, y: 74, turn: -6 },
];
// Reward & Recognition: open kraft box filled with natural crinkle paper shred
const REWARD_KRAFT_BOX = { src: "/images/occasions/reward-kraft-box.webp", width: 1500, height: 1015 };
const REWARD_KRAFT_REST = [
  { x: 16, y: 25, turn: -7 },
  { x: 49, y: 12, turn: -4 },
  { x: 84, y: 28, turn: 7 },
  { x: 32, y: 77, turn: 4 },
  { x: 67, y: 74, turn: -6 },
];

// Where the frame sits on the stage and where the products wait before they glide in. All numbers are percentages of
// the stage width; k0 is how big a product is while it waits, as a share of its final size.
// t is phones, w is 768px up (beside the text from 1024px). On both the frame fills the stage, and
// the products wait lifted above it, a little larger and spread outwards from its centre (`spread`: how much farther
// out, `lift`: how much higher), turned by `turns`. They are kept inside the stage. A layout may instead list fixed
// waiting places in `rest` ({ x, y, turn } per product, in arrival order).
const STAGE = {
  t: {
    aspect: "100 / 79", // 100 wide, 79 tall (the frame ends at 74)
    frame: { x: 3, y: 11, w: 94 },
    k0: 1.04,
    spread: 0.6,
    lift: 10,
    turns: [-8, 5, -6, 6, -5],
  },
  w: {
    aspect: "100 / 73", // 100 wide, 73 tall (the frame ends at 69)
    frame: { x: 7, y: 11, w: 86 },
    k0: 1.06,
    spread: 0.55,
    lift: 7,
    turns: [-8, 5, -6, 6, -5],
  },
};

export const OCCASIONS = [
  {
    id: "employee-onboarding",
    title: "Employee Onboarding",
    line: "Welcome kits for new joiners",
    slug: "welcome-kit",
    shop: "welcome kits",
    frame: TRAY,
    // The tray has one fitted compartment per product, so each lies straight, exactly in its own
    items: [
      pack("onboarding-diary", 0.2337, 0.3327, 0.3513),
      pack("onboarding-bottle", 0.535, 0.327, 0.1755),
      pack("onboarding-mug", 0.8135, 0.1941, 0.2711),
      pack("onboarding-pen", 0.808, 0.3654, 0.3173),
      pack("onboarding-card", 0.8149, 0.5159, 0.2846),
    ],
  },
  /* Previous Client Appreciation box animation kept commented out for reference:
  {
    id: "client-appreciation",
    title: "Client Appreciation",
    line: "Executive sets for key accounts",
    slug: "client-gifts",
    shop: "client gifts",
    frame: CLIENT_BOX,
    // Packed tight like the real box, turned to fit: the organizer lies on its side on the right, the coffee box lies on the left,
    // the two jars lie on their sides with lids towards the organizer, and the mug goes in last along the bottom with
    // its handle resting over the organizer. The tissue takes about 14% on each side.
    items: [
      pack("client-pouch", 0.71, 0.215, 0.29, 91),
      pack("client-coffee", 0.25, 0.215, 0.32, 88),
      pack("client-jar-cashew", 0.452, 0.105, 0.13, -92),
      pack("client-jar-almond", 0.452, 0.237, 0.13, -87),
      pack("client-flask", 0.5, 0.465, 0.33, 90),
    ],
    // The items wait at nearly their final angle, so the lying mug, jars and coffee box glide in without a spin.
    stage: {
      t: { ...STAGE.t, turns: [84, 96, -84, -95, 82] },
      w: { ...STAGE.w, turns: [84, 96, -84, -95, 82] },
    },
  },
  */
  {
    id: "client-appreciation",
    title: "Client Appreciation",
    line: "Executive sets for key accounts",
    slug: "client-gifts",
    shop: "client gifts",
    frame: CLIENT_COPPER_BOX,
    // Packed into the landscape copper box: Carvaan top-left over the cashews & almonds jars; model car and phone stand along
    // top-right; Sleepy Owl coffee, Borosil vacuum flask and bamboo travel mug standing side-by-side along bottom-right.
    items: [
      pack("hamper-speaker", 0.228, 0.28, 0.238, -0.5),
      pack("hamper-car", 0.545, 0.195, 0.325, 1),
      pack("hamper-stand", 0.805, 0.20, 0.175, 2),
      pack("hamper-cashews", 0.172, 0.596, 0.136, -1),
      pack("hamper-almonds", 0.312, 0.598, 0.136, 1.5),
      pack("hamper-coffee", 0.468, 0.493, 0.13, 0),
      pack("hamper-mug", 0.798, 0.502, 0.205, 0.5),
      pack("hamper-bottle", 0.635, 0.49, 0.13, -0.5),
    ],
    // Landscape copper box with items waiting around all four sides before gliding neatly into the shred bed
    stage: {
      t: { aspect: "10 / 9", frame: { x: 8, y: 15, w: 84 }, k0: 1.04, rest: HAMPER_REST },
      w: { aspect: "10 / 9", frame: { x: 10, y: 15, w: 80 }, k0: 1.05, rest: HAMPER_REST },
    },
  },
  {
    id: "work-anniversary",
    title: "Work Anniversary",
    line: "Mark every year of service",
    slug: "work-anniversary-gifts",
    shop: "anniversary gifts",
    frame: ANNIV_FOAM_BOX,
    // Each piece drops straight into its laser-cut foam compartment: Borosil flask left, Carvaan & stepped phone stand
    // center, stacked almonds & cashews right-center, and gratitude card along the far right.
    items: [
      pack("gift-flask", 0.14, 0.27, 0.148),
      pack("gift-carvaan", 0.426, 0.149, 0.326),
      pack("gift-almonds", 0.697, 0.151, 0.112),
      pack("gift-card", 0.869, 0.273, 0.145),
      pack("gift-stand", 0.426, 0.379, 0.274),
      pack("gift-cashews", 0.697, 0.374, 0.112),
    ],
    stage: {
      t: { aspect: "100 / 88", frame: { x: 6, y: 18, w: 88 }, k0: 1.04, rest: ANNIV_REST },
      w: { aspect: "100 / 88", frame: { x: 7, y: 18, w: 86 }, k0: 1.05, rest: ANNIV_REST },
    },
  },
  {
    id: "reward-and-recognition",
    title: "Reward & Recognition",
    line: "Thank high performers properly",
    slug: "rewards-and-recognition",
    shop: "reward gifts",
    frame: REWARD_KRAFT_BOX,
    // Packed in natural crinkle kraft paper: navy leather journal & black pen sleeve on the left, scented candle
    // stacked over the cream earbuds case down the middle, and the full-height recognition card on the right.
    items: [
      pack("recog-journal", 0.22, 0.274, 0.332),
      pack("recog-candle", 0.512, 0.16, 0.185),
      pack("recog-card", 0.788, 0.338, 0.324),
      pack("recog-pen", 0.312, 0.572, 0.535),
      pack("recog-earbuds", 0.512, 0.388, 0.178),
    ],
    stage: {
      t: { aspect: "100 / 87", frame: { x: 8, y: 16, w: 84 }, k0: 1.04, rest: REWARD_KRAFT_REST },
      w: { aspect: "100 / 87", frame: { x: 10, y: 16, w: 80 }, k0: 1.05, rest: REWARD_KRAFT_REST },
    },
  },
].map((occasion) => ({ stage: STAGE, ...occasion }));

// The two cards that close the section. Each picture is a still flat-lay on the page colour.
export const CLOSING = [
  {
    title: "Birthday gifts",
    slug: "employee-gifts",
    shop: "birthday gifts",
    image: { src: "/images/occasions/birthday.webp", width: 1600, height: 1000 },
  },
  {
    title: "Thank-you gifts",
    slug: "promotional-gifts",
    shop: "thank-you gifts",
    image: { src: "/images/occasions/thank-you.webp", width: 1600, height: 1000 },
  },
];
