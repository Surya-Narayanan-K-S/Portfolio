const files = (folder) => {
    const at = (part) => ({ path: `/assets/audio/projects/${folder}/${part}.m4a`, gain: 1 });
    return { rise: at("rise"), rest: at("rest"), arrival: at("arrival"), air: at("air") };
};
export const ARRANGEMENTS = {
    /** Warm and energetic: quick strings, steel guitar, horns and low drums; at rest an electric piano, a nylon guitar and cellos. */
    attenix: { files: files("skillsetu"), under: { rise: 0.75, rest: 0.5 } },
    /** Organic: marimba, kalimba, voices, pipes and hand drums; at rest kalimba, guitar and a far choir. */
    "v2v-connect": { files: files("civicpulse"), under: { rise: 0.7, rest: 0.55 } },
    /** Electric and crystalline: a running current, glass and a soft pulse; at rest a slow one, with bells. */
    beatflow: { files: files("ai-portfolio-generator"), under: { rise: 0.62, rest: 0.5 } },
};
export const UNDER = { rise: 0.85, rest: 0.6 };
export const ARRANGEMENT = {
    /** Where `rise` and `rest` repeat (s in the file). */
    loop: { start: 24, end: 56 },
    /** Seconds each change takes. */
    fade: {
        /** `rise` grows in; the theme steps back under it. */
        riseIn: 4.5,
        underRise: 3.5,
        /** The showcase opens: `rise` dies away while `rest` comes in. */
        riseOut: 5,
        restIn: 3.5,
        underRest: 5,
        /** The way back: the arrangement goes, the theme is itself again. */
        back: 5,
        underBack: 5.5,
        /** A journey hurried with Escape. */
        hurried: 1.2,
        /** Joined part-way (SOUND ON), and the accents when a journey is broken off. */
        join: 0.6,
        /** Another chapter was chosen. */
        chapter: 1.2,
    },
};
