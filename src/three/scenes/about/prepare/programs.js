import { COMPOSE_MATERIAL } from "../nebula/Nebula";
import { RIG_MATERIALS } from "../nebula/nebulaRig";
import { PORTRAIT_MATERIALS } from "../portrait/PortraitField";
import { REPEL_MATERIAL } from "../portrait/repel";
import { GROUND_MATERIAL } from "../env/Ground";
import { PLANET_MATERIALS } from "../env/AboutPlanet";
import { SKY_MATERIAL } from "../env/Sky";
import { NEBULA_MATTER_MATERIAL } from "../transition/NebulaMatter";
import { TEXT_MATTER_MATERIAL } from "../transition/TextMatter";
import { COPY_MATERIALS } from "../transition/copies";
import { MATTER_MATERIALS } from "../collapse/matter";
import { PANEL_MATTER_MATERIAL } from "../collapse/PanelMatter";
export const ABOUT_PROGRAMS = [
    // The cloud pass first: it is still About's largest program.
    { name: "nebula clouds", target: "offscreen", specs: [RIG_MATERIALS.cloud] },
    {
        name: "nebula passes",
        target: "offscreen",
        specs: [RIG_MATERIALS.bake, RIG_MATERIALS.strands, RIG_MATERIALS.knots, RIG_MATERIALS.embers, RIG_MATERIALS.glow, RIG_MATERIALS.down, RIG_MATERIALS.up],
    },
    { name: "planet picture", target: "offscreen", specs: [PLANET_MATERIALS.picture] },
    { name: "portrait springs", target: "offscreen", specs: [REPEL_MATERIAL] },
    { name: "portrait", target: "screen", specs: [PORTRAIT_MATERIALS.base, PORTRAIT_MATERIALS.sparkle, PORTRAIT_MATERIALS.body, PORTRAIT_MATERIALS.matter] },
    { name: "nebula layers", target: "screen", specs: [COMPOSE_MATERIAL, NEBULA_MATTER_MATERIAL] },
    { name: "environment", target: "screen", specs: [GROUND_MATERIAL, PLANET_MATERIALS.show, SKY_MATERIAL] },
    {
        name: "transition",
        target: "screen",
        // The probes: opaque and transparent ones (three.js keys an opaque material's program apart).
        specs: [
            { ...COPY_MATERIALS.probe, transparent: false },
            { ...COPY_MATERIALS.probe, transparent: true },
            COPY_MATERIALS.flat,
            COPY_MATERIALS.behind,
            COPY_MATERIALS.front,
            TEXT_MATTER_MATERIAL,
        ],
    },
    {
        name: "falling matter",
        target: "screen",
        specs: [MATTER_MATERIALS.ridges, MATTER_MATERIALS.rocks, MATTER_MATERIALS.planet, MATTER_MATERIALS.pieces, MATTER_MATERIALS.clouds, PANEL_MATTER_MATERIAL],
    },
];
