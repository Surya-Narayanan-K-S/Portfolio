/**
 * Phase 4: the group that holds each mounted chapter's world, registered by the SceneDirector. A chapter transition may hide the
 * outgoing world through it (for example once its picture has been copied); nothing else writes it.
 */
export const chapterGroups = {};
/**
 * Phase 4: whether a chapter's world is in place, so a transition into it can start. A chapter is ready once its scene has committed
 * (the SceneDirector marks it) and none of its own layers still holds the transition (a chapter may hold it while its files decode, as
 * About does, so its storyboard starts on a complete world). The director waits at most `CHAPTER_READY_WAIT` seconds.
 */
export const chapterReady = {};
export const chapterHolds = {};
export const CHAPTER_READY_WAIT = 3;
export function holdChapter(id, what) {
    (chapterHolds[id] ??= new Set()).add(what);
}
export function releaseChapter(id, what) {
    chapterHolds[id]?.delete(what);
}
export function isChapterInPlace(id) {
    return !!chapterReady[id] && !(chapterHolds[id]?.size ?? 0);
}
