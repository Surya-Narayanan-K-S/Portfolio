import * as THREE from "three";
import { assignedWorlds } from "@/config/projectWorlds";
import { stageFor } from "@/config/projectStages";
import { AIR_MATERIAL, buildSparks, SPARKS_MATERIAL } from "./air";
import { PLATFORM_MATERIAL, columnsShape, PLATFORM_STYLES, platformShape } from "./platform";
import { NEAR_MATERIAL, RIDGE_CRYSTALS_MATERIAL, ridgeCrystals, ridgeInstances } from "./solids";
const v3 = () => ({ value: new THREE.Vector3() });
const v4 = () => ({ value: new THREE.Vector4() });
export class Stages {
    geometries = [];
    platforms = new Map();
    solid = [];
    loose = [];
    ridge;
    crystals;
    columns = null;
    u = {
        uWorld: v4(), uStand: v4(), uRise: { value: new THREE.Vector2() }, uFoot: v4(), uFootRise: { value: new THREE.Vector2() }, uFlight: v4(), uHaze: v4(), uGlowC: v3(), uSparkC: v3(), uAirC: v3(), uSun: v3(), uStyle: { value: 0 },
        uBelt: { value: new THREE.Vector4(1, 0, 1, 0) }, uShine: v3(), uMelt: v3(), uFootC: v3(), uTipC: v3(),
    };
    set = null;
    constructor(make, shared, boulder, quality, addSolid, addLoose) {
        const U = this.u;
        const pick = (...names) => Object.fromEntries(names.map((n) => [n, shared[n]]));
        const own = (g) => {
            this.geometries.push(g);
            return g;
        };
        const built = (stand, rise, name) => make(PLATFORM_MATERIAL, { ...pick("uView", "uTime", "uWeave", "uStone"), uStand: stand, uRise: rise, uGlowC: U.uGlowC, uSparkC: U.uSparkC, uSun: U.uSun, uStyle: U.uStyle }, name);
        const platform = built(U.uStand, U.uRise, "platform");
        const stages = assignedWorlds().map(({ projectId }) => stageFor(projectId));
        for (const style of new Set(stages.map((s) => s.platform.style))) {
            const mesh = new THREE.Mesh(own(platformShape(style)), platform);
            this.platforms.set(style, mesh);
            addSolid(mesh, 6);
            this.solid.push(mesh);
        }
        this.ridge = new THREE.Mesh(own(ridgeInstances(boulder)), make(NEAR_MATERIAL, { ...pick("uView", "uEye", "uPivot", "uTime", "uStone", "uStoneNormal", "uVeins"), uBelt: U.uBelt, uShine: U.uShine, uMelt: U.uMelt }, "ridge"));
        this.crystals = new THREE.Mesh(own(ridgeCrystals(11)), make(RIDGE_CRYSTALS_MATERIAL, { ...pick("uView", "uPivot", "uTime", "uWeave"), uBelt: U.uBelt, uFootC: U.uFootC, uTipC: U.uTipC }, "ridge-crystals"));
        addSolid(this.ridge, 4);
        addSolid(this.crystals, 5);
        this.solid.push(this.ridge, this.crystals);
        if (stages.some((s) => s.ground.kind === "modules")) {
            this.columns = new THREE.Mesh(own(columnsShape()), built(U.uFoot, U.uFootRise, "columns"));
            addSolid(this.columns, 5);
            this.solid.push(this.columns);
        }
        const sparks = new THREE.Points(own(buildSparks(quality)), make(SPARKS_MATERIAL, { ...pick("uView", "uPivot", "uTime", "uPx"), uWorld: U.uWorld, uStand: U.uStand, uFlight: U.uFlight, uGlowC: U.uGlowC, uSparkC: U.uSparkC }, "sparks"));
        const full = new THREE.BufferGeometry();
        full.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
        const air = new THREE.Mesh(own(full), make(AIR_MATERIAL, { ...pick("uView", "uPivot", "uWeave"), uWorld: U.uWorld, uStand: U.uStand, uHaze: U.uHaze, uAirC: U.uAirC, uGlowC: U.uGlowC }, "air"));
        addLoose(sparks, 82);
        addLoose(air, 85);
        this.loose.push(sparks, air);
        this.hide();
    }
    /** Shown for the compiler, hidden again after it. */
    all(visible) {
        for (const o of [...this.solid, ...this.loose])
            o.visible = visible;
    }
    hide() {
        this.all(false);
    }
    /** Sets the frame. `world` is the one visited; null in the archive. */
    step(visit, world, layout, speed) {
        const U = this.u;
        if (!visit || !world) {
            if (this.set)
                this.hide();
            this.set = null;
            return;
        }
        const { stage } = visit;
        if (this.set !== stage) {
            this.set = stage;
            const P = stage.palette;
            U.uGlowC.value.set(...P.glow);
            U.uSparkC.value.set(...P.spark);
            U.uAirC.value.set(...stage.fog);
            U.uSun.value.set(...stage.light).normalize();
            U.uStyle.value = PLATFORM_STYLES[stage.platform.style];
            U.uShine.value.set(...stage.ground.rock);
            U.uMelt.value.set(...stage.ground.vein);
            U.uFootC.value.set(...stage.ground.foot);
            U.uTipC.value.set(...stage.ground.tip);
        }
        const at = stage.platform.place[layout.mode];
        const down = 1 - visit.platform;
        for (const [style, mesh] of this.platforms)
            mesh.visible = style === stage.platform.style && visit.platform > 0.001;
        // It comes up from below, and is first seen a little more from above: the eye sinks to its level.
        U.uStand.value.set(at.x, at.y + visit.lower - visit.scroll + down * 230, at.r * (1 + 0.55 * down), stage.platform.tilt + 0.34 * down);
        U.uRise.value.set(visit.platform, visit.lights);
        const ground = layout.mode === "wide" ? visit.ground : 0;
        const modules = stage.ground.kind === "modules" && !!this.columns;
        this.ridge.visible = this.crystals.visible = ground > 0.001 && !modules;
        if (this.columns)
            this.columns.visible = ground > 0.001 && modules;
        U.uFoot.value.set(688, 768 + (1 - ground) * 260, 688, 0.3);
        U.uFootRise.value.set(ground, Math.min(visit.lights, ground));
        U.uBelt.value.set(1, ground * 0.7, 1 - ground, 0);
        U.uWorld.value.set(world.x, world.y, world.r, visit.gather);
        U.uFlight.value.set(visit.way, Math.min(1, speed), visit.lights, 0);
        U.uHaze.value.set(visit.air * stage.haze, visit.passing, visit.lights, 0);
        this.loose[0].visible = visit.gather > 0 || speed > 0.01 || visit.lights > 0;
        this.loose[1].visible = visit.air > 0.002 || visit.lights > 0;
    }
}
