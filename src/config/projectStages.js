import { ASSIGNMENTS, LOOKS } from "./projectWorlds";
const ENTER = {
    seconds: 9.6,
    wake: [0, 1.5],
    gather: [0.15, 4.6],
    travel: [0.7, 8.4],
    others: [2.6, 5.4],
    air: [3.6, 5.5, 7.8],
    platform: [5.2, 8.5],
    lights: [5.9, 8.5],
    ground: [5.7, 8.9],
    interface: 7.5,
};
const LEAVE = {
    seconds: 7.6,
    platform: [0.7, 3.4],
    travel: [0.9, 7.4],
    others: [3.0, 6.2],
    air: [1.6, 3.0, 4.8],
    interface: 5.6,
};
const PLATFORM = { wide: { x: 944, y: 449, r: 350 }, tall: { x: 750, y: 700, r: 268 } };
export const STAGES = {
    /**
     * The dark world of plates and currents: electric blue and violet. Nothing here is round: hexagonal plates for a deck, columns for the
     * ground, a ring of short lit pieces, air in facets. The eye comes down more steeply, over the pole, and the world turns the most.
     */
    beatflow: {
        palette: { accent: "#6f8dff", light: "#cdd8ff", deep: "#1b1f74", second: "#b45cff", glow: [0.13, 0.36, 1.55], spark: [0.72, 0.2, 1.5] },
        enter: { ...ENTER, seconds: 9.8, travel: [0.7, 8.6], air: [3.4, 5.2, 7.7], platform: [5.3, 8.7], lights: [6.1, 8.9], interface: 7.7 },
        leave: LEAVE,
        way: {
            wide: { near: { x: 1130, y: 400, r: 260 }, over: { x: 900, y: 1560, r: 2000 }, place: { x: 980, y: 318, r: 232 } },
            tall: { near: { x: 900, y: 500, r: 200 }, over: { x: 800, y: 1500, r: 1600 }, place: { x: 764, y: 420, r: 196 } },
        },
        round: 0.24,
        haze: 0.85,
        air: [0.2, 0.32, 1.5],
        fog: [0.045, 0.05, 0.3],
        light: [-0.5, 0.45, 0.74],
        ring: { tilt: 0.3, roll: -0.36, light: 1.15 },
        awake: 0.3,
        sky: { star: { wide: { x: 600, y: 90, k: 0.18 }, tall: { x: 560, y: 60, k: 0.18 } }, starLight: 0.35, spread: 1.5, nebula: 0.3, wash: [0.1, 0.09, 1.0], washK: 0.62 },
        platform: { style: "lattice", place: { wide: { x: 944, y: 446, r: 330 }, tall: { x: 750, y: 700, r: 262 } }, tilt: 0.19 },
        ground: { kind: "modules", rock: [0.3, 0.35, 1], vein: [0.2, 0.4, 1], foot: [0.15, 0.4, 1.6], tip: [0.7, 0.3, 1.4] },
    },
    /**
     * The great emerald world: the longest way in, through the thickest air, since it already fills the foreground when it is chosen. Its
     * deck is a map with pulses running along the streets; green crystals on dark rock, orange only in the faults.
     */
    "v2v-connect": {
        palette: { accent: "#25d36c", light: "#a6ffc6", deep: "#06421f", second: "#ff9a3c", glow: [0.05, 1.1, 0.3], spark: [1.25, 0.46, 0.06] },
        enter: { ...ENTER, seconds: 10.4, wake: [0, 1.7], gather: [0.15, 4.2], travel: [0.7, 9.1], others: [3.2, 5.6], air: [2.9, 5.3, 8.4], platform: [5.9, 9.2], lights: [6.4, 9.0], ground: [6.3, 9.6], interface: 8.2 },
        leave: { ...LEAVE, seconds: 8, travel: [0.9, 7.8], interface: 6 },
        way: {
            wide: { near: { x: 520, y: 700, r: 640 }, over: { x: 760, y: 1500, r: 1750 }, place: { x: 952, y: 372, r: 306 } },
            tall: { near: { x: 700, y: 900, r: 560 }, over: { x: 720, y: 1500, r: 1500 }, place: { x: 752, y: 470, r: 238 } },
        },
        round: 0.07,
        haze: 0.95,
        air: [0.05, 0.95, 0.36],
        fog: [0.015, 0.2, 0.085],
        light: [-0.55, 0.62, 0.56],
        ring: { tilt: 0.2, roll: -0.1, light: 1.1 },
        awake: 0.16,
        sky: { star: { wide: { x: 596, y: 92, k: 0.2 }, tall: { x: 560, y: 60, k: 0.2 } }, starLight: 0.4, spread: 1.25, nebula: 0.34, wash: [0.03, 0.42, 0.2], washK: 0.5 },
        platform: { style: "atlas", place: { wide: { x: 944, y: 449, r: 362 }, tall: { x: 750, y: 700, r: 272 } }, tilt: 0.145 },
        ground: { kind: "crystals", rock: [0.2, 0.5, 0.3], vein: [1, 0.36, 0.05], foot: [0.1, 1.5, 0.4], tip: [0.16, 0.95, 0.5] },
    },
    /** The ringed crystal world: a round forge of dark metal with molten channels; amber and rose crystals on lava rock. */
    attenix: {
        palette: { accent: "#ff8a2a", light: "#ffc27a", deep: "#7a2c06", second: "#e2559a", glow: [1.5, 0.46, 0.06], spark: [1.3, 0.22, 0.42] },
        enter: ENTER,
        leave: LEAVE,
        way: {
            wide: { near: { x: 930, y: 270, r: 300 }, over: { x: 430, y: 1330, r: 1900 }, place: { x: 972, y: 326, r: 246 } },
            tall: { near: { x: 800, y: 330, r: 200 }, over: { x: 600, y: 1360, r: 1500 }, place: { x: 768, y: 430, r: 205 } },
        },
        round: 0.16,
        haze: 0.8,
        air: [0.5, 0.2, 0.62],
        fog: [0.17, 0.035, 0.16],
        light: [-0.62, 0.5, 0.6],
        ring: { tilt: 0.17, roll: -0.17, light: 0.3 },
        awake: 0.12,
        sky: { star: { wide: { x: 590, y: 96, k: 0.24 }, tall: { x: 560, y: 60, k: 0.24 } }, starLight: 0.45, spread: 1.4, nebula: 0.3, wash: [0.5, 0.05, 0.95], washK: 0.4 },
        platform: { style: "forge", place: PLATFORM, tilt: 0.135 },
        ground: { kind: "crystals", rock: [0.72, 0.24, 0.13], vein: [1, 0.32, 0.05], foot: [1.9, 0.42, 0.04], tip: [0.95, 0.12, 0.62] },
    },
};
/** A stage for a project that has none of its own yet: its world's colours on the round platform. */
function made(world) {
    const look = LOOKS[world];
    const css = (c, k) => `rgb(${c.map((v) => Math.round(255 * Math.min(1, Math.max(0, v * k)) ** (1 / 2.2))).join(" ")})`;
    const base = STAGES.attenix;
    return {
        ...base,
        palette: { accent: css(look.ember, 0.9), light: css(look.ember.map((v) => 0.35 + 0.65 * v), 1), deep: css(look.ember, 0.12), second: css(look.air, 0.8), glow: look.ember.map((v) => v * 1.4), spark: look.air },
        air: look.air,
        fog: look.air.map((v) => v * 0.35),
        ring: { tilt: look.ring?.tilt ?? 0.2, roll: look.ring?.roll ?? -0.2, light: 1.2 },
        sky: { ...base.sky, wash: look.air },
        ground: { kind: "crystals", rock: look.ember, vein: look.ember, foot: look.ember, tip: look.air },
    };
}
const made_ = new Map();
export function stageFor(project) {
    const own = STAGES[project];
    if (own)
        return own;
    let stage = made_.get(project);
    if (!stage) {
        const world = Object.keys(ASSIGNMENTS).find((id) => ASSIGNMENTS[id].projectId === project);
        stage = made(world ?? "planet-04");
        made_.set(project, stage);
    }
    return stage;
}
