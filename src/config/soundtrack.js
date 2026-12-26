export const SOUNDTRACK = {
    files: {
        opening: { path: "/assets/audio/opening/opening.m4a", bytes: 495_311, gain: 1 },
        release: { path: "/assets/audio/opening/release.m4a", bytes: 86_740, gain: 1 },
        bed: { path: "/assets/audio/arrival/anticipation.m4a", bytes: 2_277_040, gain: 1, loopStart: 80 },
        transition: { path: "/assets/audio/about/transition.m4a", bytes: 335_687, gain: 1 },
        about: { path: "/assets/audio/about/theme.m4a", bytes: 1_981_701, gain: 1, loopStart: 48 },
        skillsScore: { path: "/assets/audio/skills/transition.m4a", bytes: 454_678, gain: 1 },
        skills: { path: "/assets/audio/skills/theme.m4a", bytes: 2_433_557, gain: 1, loopStart: 24, loopEnd: 120 },
        projectsScore: { path: "/assets/audio/projects/transition.m4a", bytes: 566_830, gain: 1 },
        projects: { path: "/assets/audio/projects/theme.m4a", bytes: 2_434_193, gain: 1, loopStart: 24, loopEnd: 120 },
        contactScore: { path: "/assets/audio/contact/transition.m4a", bytes: 363_438, gain: 1 },
        contact: { path: "/assets/audio/contact/theme.m4a", bytes: 2_433_856, gain: 1, loopStart: 24, loopEnd: 120 },
    },
    /** The musical grid, in seconds after ENTER. */
    grid: { offset: 0.4, beat: 0.5, bar: 2.0 },
    /** The climax: the downbeat of bar 10, the same moment as the reveal (config/opening.ts, playSeconds.full). */
    climax: 18.4,
    /** The opening cue's natural end (its reverb tail and about 2 s of near-silence from 22.4 s are part of the file). */
    openingEnd: 24.4,
    /**
     * 4C: Arrival's anticipation theme enters on the downbeat of bar 12, from near silence: the climax has died away by about 21 s
     * (the opening's own tail runs on to 24.4 s underneath it).
     */
    bedAt: 22.4,
    /** P4: SOUND ON during the opening joins the score at the next beat up to the downbeat of bar 9; later, the bed at the next bar. */
    joinScoreUntil: 16.4,
    /** The skip release cue's length; after a skip (or with reduced motion) the bed enters on the first bar after it ends. */
    releaseLength: 4.0,
    /** The opening cue starts this long after ENTER is pressed, on the audio clock; the picture counts from that same moment. */
    startLead: 0.1,
    /** Anything scheduled is scheduled at least this far ahead of the audio clock. */
    scheduleLead: 0.03,
    /** SOUND ON / SOUND OFF fade (the master volume). */
    toggleFade: 0.3,
    /** A cue joined part-way through fades in over this long, from its first beat. */
    joinFade: 0.3,
    /** After a skip the opening cue fades out over this long, from the next beat (the release cue starts on that beat). */
    skipFade: 0.8,
    /** The audio engine waits at most this long for the browser to start or resume audio before the picture goes on without it. */
    startGraceSeconds: 0.6,
    resumeGraceSeconds: 1.0,
    /** If the opening audio is not decoded this long after Arrival is ready, ENTER appears anyway (the opening then starts silently). */
    decodeGraceSeconds: 3,
    /** The visitor's last sound choice (ENTER, ENTER WITHOUT SOUND or the sound control): "on" or "off". */
    preferenceKey: "nr-portfolio:sound",
    /**
     * The music each chapter plays at rest: every chapter has its own theme.
     */
    scenes: { arrival: "bed", about: "about", skills: "skills", projects: "projects", contact: "contact" },
    /**
     * 4C: the Arrival-to-About score and its hand-overs (seconds). The score starts with the transition's clock and, while it plays, is that
     * clock (the picture follows the audio). Arrival's theme fades out under its opening (`bedFade`); About's theme enters at `themeAt` on
     * the score's clock, fading in over `themeFade` as the score resolves. A skip fades the score over `skipFade` and brings the theme in at
     * once. Reduced motion cross-fades the two themes over `reducedFade`; About to Arrival brings Arrival's theme back (at its own phase)
     * over `returnFade`.
     */
    score: { bedFade: 2.5, themeAt: 12.5, themeFade: 2.5, skipFade: 0.8, themeSkipFade: 1.2, reducedFade: 0.8, returnFade: 1.2 },
    /**
     * S6: the About-to-Skills score (seconds). Its bars fall on the bars of the About theme that is playing when the visitor leaves, which
     * plays on, untouched, while the score's own clock, pulse and low notes join it; the theme fades out underneath from `outAt` to
     * `outAt + outFade` on the score's clock, once the score carries the pulse. The nearest bar is up to 1 s away, so the score starts up to
     * 1 s ahead of the picture or behind it; the picture closes that over its first `settle` s (running 0.8 to 1.2 times real time, while
     * everything still drifts), and from there on the two are one clock. The Skills theme enters at `themeAt`, the end of that clock, on a
     * bar line, as the score resolves. Skip and reduced motion: as `score`.
     */
    skillsScore: { settle: 8, outAt: 4, outFade: 5.5, themeAt: 18, themeFade: 1.5, skipFade: 0.8, themeSkipFade: 1.2 },
    /**
     * The Skills-to-Projects score, on the same terms as `skillsScore`: it starts on a bar line of the Skills theme that is playing, which
     * goes on, untouched, until the score has taken over its pulse (`outAt` to `outAt + outFade`); the picture settles onto the score's clock
     * within `settle` s; the Projects theme enters at `themeAt`, the end of that clock, on a bar line, while the score resolves into its key.
     */
    projectsScore: { settle: 8, outAt: 4, outFade: 5.5, themeAt: 22, themeFade: 3, skipFade: 0.8, themeSkipFade: 1.2 },
    /**
     * The Projects-to-Contact score, on the same terms again. It starts on a bar line of the Projects theme, which gives way early (`outAt`
     * to `outAt + outFade`), while the worlds draw together; picture and score are one clock from `settle` on, before the astronaut comes
     * into view and well before the high note. The Contact theme enters on the bar line at `themeAt`, on the chord the score ends with, and
     * the score is gone when the picture comes to rest: nothing of it plays on over the page.
     */
    contactScore: { settle: 7, outAt: 1.5, outFade: 4, themeAt: 16, themeFade: 2.5, skipFade: 0.8, themeSkipFade: 1.2 },
    /**
     * 4C perf: a stall of the page while the score plays (a long main-thread task or a long GPU-process task: no frame is drawn, but the
     * audio runs on). A gap between two frames of more than `gap` s and more than `factor` times the page's usual frame gap, after which
     * the score is more than `ahead` s ahead of the picture, is a stall. A dropped frame or two is not, and neither is a page that is
     * simply slow (its usual gap is long too): the picture follows the score as before. A suspended context is not either: its clock
     * stops with the picture. After a stall the picture catches up with the score instead of jumping: at 1 + (how far behind) / `window`
     * times real time, never less than 1 + `minExtra` (so the last part of the gap closes quickly too) and never more than `maxRate`.
     * The score is never moved.
     */
    stall: { gap: 0.25, factor: 4, ahead: 0.12, window: 1.0, minExtra: 0.5, maxRate: 3 },
    text: {
        on: "Sound on",
        off: "Sound off",
        unavailable: "Sound unavailable",
        waiting: "Sound is on. It starts with your first click or key press.",
    },
};
