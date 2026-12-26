/**
 * Contact, "The Astronaut's Return": the words, the ways to write, and the places of everything in the picture. The journey there is in
 * projectsToContact.ts. Positions and sizes are design px of the 1376 x 768 frame, y down, in the two compositions Projects has.
 */
export const CONTACT_TEXT = {
    index: "05",
    heading: "Contact",
    lines: ["Every great", "journey starts", "with a"],
    last: "Conversation.",
    lede: "You've explored my universe. Now let's create something together.",
    channels: "Transmission channels",
    copyright: "© 2026 Surya Narayanan K S",
};
export const CHANNELS = [
    { id: "linkedin", name: "LinkedIn", address: "linkedin.com/in/surya-narayanan-k-s", href: "https://www.linkedin.com/in/surya-narayanan-k-s/" },
];
/** How far behind Projects' view the eye of Contact stands (distances to the star). It is the first distance of the journey. */
export const CONTACT_BACK = 3.2;
/** The larger sky's maps cover this window (design px of the wide composition). */
export const COSMOS = { x: -212, y: -206, w: 1800, h: 1180, strands: 0.36, gas: 0.42, flow: { reach: 13, seconds: 21 }, depth: 16 };
export const CONTACT_PLACES = {
    wide: {
        galaxy: { x: 728, y: 251, r: 232 },
        worlds: {
            "planet-06": { x: 1229, y: 174, r: 35 },
            "planet-04": { x: 627, y: 337, r: 28 },
            "planet-05": { x: 962, y: 148, r: 5 },
            "planet-01": { x: 566, y: 196, r: 6 },
            "planet-03": { x: 884, y: 265, r: 14 },
            // The great world of Projects sinks below the frame.
            "planet-02": { x: 610, y: 900, r: 58 },
        },
        limb: { x: 1400, y: 1030, r: 585, depth: 1.1 },
        floor: [790, 210],
        rocks: [
            { x: -26, y: 742, r: 118, depth: 0.3, turn: [0.5, 0.3, 0.16], spin: 0.006, veins: 1.9, stretch: [1.25, 0.66, 1] },
            { x: 196, y: 756, r: 124, depth: 0.27, turn: [1.9, 0.8, 0.2], spin: -0.005, veins: 1.8, stretch: [1.5, 0.6, 1] },
            { x: 522, y: 758, r: 72, depth: 0.33, turn: [2.6, 1.7, 0.5], spin: 0.007, veins: 1.9, stretch: [1.2, 0.8, 1] },
            { x: 14, y: 590, r: 24, depth: 0.5, turn: [0.9, 2.2, 0.4], spin: 0.05, veins: 0.1, stretch: [1, 0.85, 0.9] },
            { x: 424, y: 690, r: 26, depth: 0.55, turn: [2.1, 0.4, 0.7], spin: -0.04, veins: 0.16, stretch: [1, 0.86, 0.9] },
            { x: 1354, y: 521, r: 23, depth: 0.6, turn: [0.3, 1.4, 0.2], spin: 0.045, veins: 0.3, stretch: [1, 0.85, 0.9] },
            { x: 1040, y: 738, r: 27, depth: 0.5, turn: [1.3, 0.2, 1.1], spin: -0.05, veins: 0.3, stretch: [1.1, 0.8, 0.9] },
            { x: 1366, y: 770, r: 88, depth: 0.3, turn: [2.9, 1.1, 0.6], spin: 0.008, veins: 1.8, stretch: [1.2, 0.75, 1] },
            { x: 915, y: 621, r: 10, depth: 0.8, turn: [0.7, 0.7, 0.2], spin: 0.08, veins: 0, stretch: [1, 0.8, 0.9] },
            { x: 1187, y: 366, r: 6, depth: 0.9, turn: [1.7, 2.7, 0.2], spin: 0.09, veins: 0, stretch: [1, 0.8, 0.9] },
        ],
        astronaut: { x: 1084, y: 470, size: 1.62, depth: 0.44 },
    },
    tall: {
        galaxy: { x: 838, y: 300, r: 170 },
        worlds: {
            "planet-06": { x: 962, y: 178, r: 24 },
            "planet-04": { x: 548, y: 452, r: 17 },
            "planet-05": { x: 936, y: 268, r: 4 },
            "planet-01": { x: 700, y: 250, r: 5 },
            "planet-03": { x: 905, y: 392, r: 9 },
            "planet-02": { x: 700, y: 1220, r: 48 },
        },
        limb: { x: 1090, y: 1250, r: 560, depth: 1.1 },
        floor: [1180, 250],
        rocks: [
            { x: 470, y: 1100, r: 96, depth: 0.3, turn: [0.5, 0.3, 0.16], spin: 0.006, veins: 0.5, stretch: [1.25, 0.7, 1] },
            { x: 630, y: 1122, r: 70, depth: 0.28, turn: [1.9, 0.8, 0.2], spin: -0.005, veins: 0.42, stretch: [1.4, 0.65, 1] },
            { x: 512, y: 610, r: 15, depth: 0.5, turn: [0.9, 2.2, 0.4], spin: 0.05, veins: 0.1, stretch: [1, 0.85, 0.9] },
            { x: 1000, y: 700, r: 13, depth: 0.6, turn: [0.3, 1.4, 0.2], spin: 0.045, veins: 0.3, stretch: [1, 0.85, 0.9] },
            { x: 1010, y: 1096, r: 60, depth: 0.3, turn: [2.9, 1.1, 0.6], spin: 0.008, veins: 0.5, stretch: [1.2, 0.75, 1] },
        ],
        astronaut: { x: 800, y: 560, size: 1.12, depth: 0.44 },
    },
};
export const CONTACT_SCENE = {
    motes: { high: 5200, medium: 3400, low: 1600 },
    /** The galaxy: how far it is tipped (height to width), its lean (rad), seconds for a turn. */
    galaxy: { flat: 0.44, lean: -0.36, period: 900 },
    /** Seconds from the first frame to the words, when there is no journey; the fade out of the dark on a direct visit. */
    entrance: { interface: 0.7, fade: 0.9 },
};
/** `?contactPreview=1`, only in development builds or a build made with NEXT_PUBLIC_ARRIVAL_REVIEW=1: see state/contactPreview.ts. */
export function contactPreview() {
    if (typeof window === "undefined")
        return false;
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_ARRIVAL_REVIEW !== "1")
        return false;
    return new URLSearchParams(window.location.search).get("contactPreview") === "1";
}
