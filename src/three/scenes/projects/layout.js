import { DESIGN } from "@/config/arrival";
import { STAR } from "@/config/projects";
/** The portrait window: its size in design px, and how far the star stands above its centre. */
const TALL = { w: 560, h: 1180, below: 176 };
export function projectsLayout(w, h) {
    if (w / Math.max(1, h) < 1) {
        const s = Math.max(w / TALL.w, h / TALL.h);
        return { mode: "tall", w, h, s: Math.min(s, w / 430), cx: STAR.x, cy: STAR.y + TALL.below };
    }
    return { mode: "wide", w, h, s: Math.min(w / DESIGN.width, h / DESIGN.height), cx: DESIGN.width / 2, cy: DESIGN.height / 2 };
}
