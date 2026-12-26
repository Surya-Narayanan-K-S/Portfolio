import { create } from "zustand";
import { chapterById, isChapterReady, transitionSeconds } from "@/config/chapters";
let noticeCount = 0;
// Per-frame values live outside React state so they never trigger re-renders.
/**
 * The running chapter transition. Written only by the SceneDirector. Phase 4: `elapsed` is the transition clock (seconds, advanced by
 * each rendered frame's delta capped at 1/30 s, so a hidden tab pauses it and it resumes from the same frame), `duration` its length,
 * and `progress` the eased 0..1 the director's camera and background use.
 */
export const transition = {
    progress: 1,
    elapsed: 0,
    duration: 0,
    /**
     * Phase 4C: the clock this transition follows, when one is set (the soundtrack sets it while a transition's score plays, so the
     * picture and the music share one clock). Called by the director each frame with the current `elapsed` and the frame's capped
     * step; returns the new `elapsed` (never less than the current one). Null: the director's own frame clock.
     */
    follow: null,
    /** Phase 4C: 1 normally; above 1 while a skip hurries the rest of the transition (skipTransition). */
    rush: 1,
};
/**
 * Phase 4C perf: chapters whose transitions wait until their world has been prepared ahead of time (About: every shader program compiled
 * and its geometry built, three/scenes/about/prepare). Registered by the director while such a chapter can be reached; released by the
 * preparation when it is done (or fails, or the 3D view goes away). A request made meanwhile is held (`held`) and then starts normally.
 * A chapter may wait for more than one thing: Contact also waits for an open project to be left (state/projects.ts).
 */
const startHolds = new Map();
export function holdChapterStart(id, why = "preparation") {
    startHolds.set(id, (startHolds.get(id) ?? new Set()).add(why));
}
export function releaseChapterStart(id, why = "preparation") {
    const reasons = startHolds.get(id);
    if (!reasons?.delete(why) || reasons.size)
        return;
    startHolds.delete(id);
    const { held, goTo } = useExperience.getState();
    if (held !== id)
        return;
    useExperience.setState({ held: null });
    goTo(id);
}
export function isChapterStartHeld(id) {
    return startHolds.has(id);
}
/**
 * Phase 4C: skip the rest of the running transition (Escape, or the Skip control). Nothing is cut: the remaining time plays `rush` times
 * faster, so it ends within `seconds`. Returns false if there is nothing left to skip.
 */
export function skipTransition(seconds) {
    const { from, to } = useExperience.getState();
    if (from === to || transition.rush > 1 || transition.duration <= 0)
        return false;
    const left = transition.duration - transition.elapsed;
    if (left <= seconds)
        return false;
    transition.rush = left / seconds;
    return true;
}
/**
 * `rawX`/`rawY` (-1..1, y up) are the cursor itself, `active` is true while a mouse or pen is over the page (touch never sets it).
 * `x`/`y` are the camera parallax input that the Phase 1 director reads. They are kept at 0 on purpose: the Arrival environment must not
 * move with the cursor. A later chapter that wants camera parallax would set them again (in state/useEnvironment.ts).
 */
export const pointer = { x: 0, y: 0, rawX: 0, rawY: 0, active: false };
export const stats = { fps: 0, calls: 0, triangles: 0 };
export const useExperience = create((set) => ({
    from: "arrival",
    to: "arrival",
    quality: "high",
    reducedMotion: false,
    debug: false,
    notice: null,
    intro: "boot",
    introKind: null,
    loadState: "loading",
    loadProgress: 0,
    loadedBytes: 0,
    totalBytes: 0,
    optionalFailed: false,
    soundOn: false,
    soundWaiting: false,
    audioAvailable: true,
    clockHold: true,
    introSkipped: false,
    queued: null,
    held: null,
    goTo: (id, instant = false) => set((s) => {
        const running = s.from !== s.to;
        // Phase 4C perf: a new request replaces one that is waiting for its preparation (the last one wins).
        const held = s.held !== null && s.held !== id ? { held: null } : {};
        if (!isChapterReady(id)) {
            return { ...held, notice: { id: ++noticeCount, text: `${chapterById[id].label} is not open yet. You are staying on ${chapterById[s.to].label}.` } };
        }
        // Phase 4: a transition always plays to its end. A request made meanwhile waits for it (the last one wins).
        if (running)
            return { ...held, queued: id === s.to ? null : id };
        if (id === s.to)
            return s.held !== null ? { held: null } : s;
        if (!instant && startHolds.has(id))
            return { held: id };
        // Phase 4: reduced motion gets a short cross-fade instead of a cut (the director picks its length).
        transition.progress = instant ? 1 : 0;
        transition.elapsed = 0;
        transition.rush = 1;
        transition.duration = instant ? 0 : transitionSeconds(s.to, id, s.reducedMotion);
        return { from: instant ? id : s.to, to: id, queued: null, held: null };
    }),
    settle: () => {
        set((s) => ({ from: s.to }));
        const { queued, goTo } = useExperience.getState();
        if (queued) {
            useExperience.setState({ queued: null });
            goTo(queued);
        }
    },
    announce: (text) => set({ notice: { id: ++noticeCount, text } }),
    dismissNotice: () => set({ notice: null }),
    // Reaching the reveal or the end always lets Arrival's clock run, whichever path got there.
    setIntro: (phase) => set(phase === "reveal" || phase === "done" ? { intro: phase, clockHold: false } : { intro: phase }),
    releaseClock: () => set({ clockHold: false }),
    setSound: (on) => set({ soundOn: on }),
    reportSceneFailure: () => set({ loadState: "failed" }),
}));
/** 0..1 visibility of a chapter during a transition. */
export function chapterWeight(id) {
    const { from, to } = useExperience.getState();
    if (id === to)
        return from === to ? 1 : transition.progress;
    if (id === from)
        return 1 - transition.progress;
    return 0;
}
