import { DESIGN } from "@/config/arrival";
import { ORBITS, SKILLS } from "@/config/skills";
export function skillsLayout(w, h) {
    const aspect = w / Math.max(1, h);
    const H = SKILLS.hole;
    if (aspect < 1) {
        // Portrait: the system fits the width, below the heading; the field picker and the panel follow under it.
        const short = h < 720;
        const s = Math.min(w / 780, (h * (short ? 0.4 : 0.46)) / 660);
        const top = short ? 112 : Math.max(124, h * 0.155);
        const reach = ORBITS.stacked.main.ry + ORBITS.stacked.main.size + 34;
        return { mode: "stacked", w, h, s, hx: w / 2, hy: top + reach * s, reach, named: false };
    }
    if (aspect < 1.5 || w < 1000 || h <= 520) {
        // The system takes the left, everything to read stands in one column on the right.
        const column = splitColumn(w);
        const area = w - column;
        const s = Math.min(area / 812, (h - 64) / 668);
        return { mode: "split", w, h, s, hx: area / 2, hy: 58 + (h - 58) / 2, reach: 332, named: s >= 0.72 };
    }
    const s = Math.min(w / DESIGN.width, h / DESIGN.height);
    return { mode: "wide", w, h, s, hx: w / 2 + (H.x - DESIGN.width / 2) * s, hy: h / 2 + (H.y - DESIGN.height / 2) * s, reach: 320, named: s >= 0.72 };
}
/** Width of the reading column in the split composition (CSS px). */
export function splitColumn(w) {
    return Math.round(Math.min(420, Math.max(300, w * 0.34)));
}
