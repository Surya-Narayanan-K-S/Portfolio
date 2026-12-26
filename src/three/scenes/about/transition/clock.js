import { transition, useExperience } from "@/state/experience";
import { reviewParams } from "@/three/scenes/arrival/review";
/** `other`: the chapter About is coming from or going to. S5: only with Arrival does the storyboard play. */
export function aboutTransition() {
    const { from, to, reducedMotion } = useExperience.getState();
    let direction = null;
    if (from !== to && to === "about")
        direction = "in";
    else if (from !== to && from === "about")
        direction = "out";
    return { direction, other: direction === "in" ? from : to, elapsed: transition.elapsed, duration: transition.duration, reduced: reducedMotion };
}
if (typeof window !== "undefined" && reviewParams())
    window.__chapterTransition = transition;
