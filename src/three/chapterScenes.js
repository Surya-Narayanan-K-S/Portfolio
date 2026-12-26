import { lazy } from "react";
/**
 * Each chapter's 3D world registers here. Adding a chapter never requires
 * editing another chapter.
 */
export const CHAPTER_SCENES = {
    arrival: lazy(() => import("./scenes/arrival/ArrivalScene")),
    about: lazy(() => import("./scenes/about/AboutScene")),
    skills: lazy(() => import("./scenes/skills/SkillsScene")),
    projects: lazy(() => import("./scenes/projects/ProjectsScene")),
    contact: lazy(() => import("./scenes/contact/ContactScene")),
};
/**
 * Phase 4C perf: chapters prepared ahead of their first transition (built and compiled while the visitor is still elsewhere). The
 * director mounts a chapter's preparer once the opening is done, and a transition into that chapter waits for it (state/experience.ts).
 */
export const CHAPTER_PREPARE = {
    about: lazy(() => import("./scenes/about/prepare/AboutPrepare")),
    skills: lazy(() => import("./scenes/skills/SkillsPrepare")),
    projects: lazy(() => import("./scenes/projects/ProjectsPrepare")),
    contact: lazy(() => import("./scenes/contact/ContactPrepare")),
};
