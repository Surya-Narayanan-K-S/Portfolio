import * as THREE from "three";
import { BELT, NEBULA, PROJECTS_SCENE, STAR } from "@/config/projects";
import { WORLD_IDS } from "@/config/projectWorlds";
import { DOWN_MATERIAL, UP_MATERIAL } from "@/three/scenes/skills/shaders";
import { createWeaveTarget, WEAVE_MATERIAL } from "@/three/shared/singularity/accretion";
import { dropPicture } from "./assets";
import { FINISH_MATERIAL, LAY_MATERIAL } from "./finish";
import { buildMotes, buildOrbitLines, MOTES_MATERIAL, ORBITS_MATERIAL } from "./motes";
import { PASSAGE_MATERIAL } from "./passage";
import { ASSEMBLE_MATERIAL, MOONS_MATERIAL, PLANET_MATERIAL } from "./planet";
import { RING_MATERIAL, ringProfile } from "./rings";
import { BELT_MATERIAL, beltInstances, CRYSTALS_MATERIAL, crystalShapes, NEAR_MATERIAL, nearInstances, placeNear, rockShape } from "./solids";
import { SKY_MATERIAL } from "./sky";
import { project } from "./space";
import { Stages } from "./stages";
import { System, WHOLE } from "./system";
import { part, starApart, starFor } from "./visit";
/** The finished page: what everything else in this chapter leads to. */
export const RESTING = {
    nebula: { scale: 1, radius: 1e5, light: 1 },
    star: 1,
    stars: 1,
    belt: { form: 1, light: 1 },
    near: 1,
    motes: { wind: 1, far: 1, near: 1, orbits: 1 },
    reveal: WHOLE,
    add: 0,
    exposure: 1,
    mask: null,
    passage: null,
    visit: null,
    speed: 0,
    hovered: null,
    dt: 0,
    cosmos: null,
};
/** A world that thins away takes its moons with it. */
const smoothThere = (k) => (k >= 1 ? 1 : k * k * (3 - 2 * k));
const LEVELS = 5;
const TAU = Math.PI * 2;
const quad = () => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    return g;
};
const target = (w, h, extra = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...extra });
export class ProjectsRig {
    quality;
    pictures;
    /** The mesh that shows the picture (the scene component adds it to the chapter's group). */
    screen;
    system = new System();
    materials = [];
    tri = new THREE.BufferGeometry();
    quad = quad();
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    pass = new THREE.Scene();
    passMesh;
    world = new THREE.Scene();
    hard = new THREE.Scene();
    weave = createWeaveTarget();
    weaveDrawn = false;
    relief = {};
    profiles = [];
    geometries = [this.tri, this.quad];
    parts = [];
    near;
    nearMesh;
    stages;
    nearFor = "";
    passage;
    sky;
    motes;
    belt = [];
    guest = null;
    kit;
    users = new Set();
    shared;
    m;
    targets = null;
    size = { w: 0, h: 0 };
    constructor(quality, pictures, shapes, boulder) {
        this.quality = quality;
        this.pictures = pictures;
        this.tri.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
        this.passMesh = new THREE.Mesh(this.tri);
        this.passMesh.frustumCulled = false;
        this.pass.add(this.passMesh);
        for (const s of Object.keys(pictures.relief)) {
            const image = pictures.relief[s].image;
            this.relief[s] = new THREE.WebGLRenderTarget(image.width, image.height / 4, {
                wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, depthBuffer: false,
            });
        }
        this.shared = {
            uView: { value: new THREE.Vector4(688, 384, 1376, 768) },
            uTime: { value: 0 },
            uPx: { value: 1 },
            uEye: { value: new THREE.Vector4() },
            uPivot: { value: new THREE.Vector2(688, 384) },
            uTouch: { value: new THREE.Vector4(0, 0, 0, PROJECTS_SCENE.pointer.reach) },
            uWeave: { value: this.weave.texture },
            uPath: { value: this.system.paths },
            uPathLight: { value: this.system.pathLights },
            uBelt: { value: new THREE.Vector4(1, 1, 0, 0) },
            uIn: { value: new THREE.Vector4(1, 1, 1, 1) },
            uRate: { value: TAU / BELT.period },
            uStone: { value: pictures.stone },
            uStoneNormal: { value: pictures.stoneNormal },
            uVeins: { value: this.relief.volcanic?.texture ?? null },
            uShine: { value: new THREE.Vector3(1, 0.46, 0.22) },
            uMelt: { value: new THREE.Vector3(1, 0.34, 0.05) },
        };
        const S = this.shared;
        const make = (spec, uniforms, name) => {
            const m = new THREE.ShaderMaterial({ ...spec, uniforms });
            m.name = `projects-${name}`;
            m.toneMapped = false;
            this.materials.push(m);
            return m;
        };
        const pick = (...names) => Object.fromEntries(names.map((n) => [n, S[n]]));
        this.m = {
            weave: make(WEAVE_MATERIAL, {}, "weave"),
            assemble: make(ASSEMBLE_MATERIAL, { uFile: { value: null }, uRows: { value: 1 } }, "assemble"),
            sky: make(SKY_MATERIAL, { ...pick("uView", "uEye", "uPivot", "uTouch", "uWeave", "uTime"), uStrands: { value: pictures.strands }, uGas: { value: pictures.gas }, uFlow: { value: pictures.flow }, uNeb: { value: new THREE.Vector4(1, 1, 1, 1e5) }, uStar: { value: new THREE.Vector4(STAR.x, STAR.y, 1, 1) }, uStarsIn: { value: 1 }, uWash: { value: new THREE.Vector4() } }, "sky"),
            lay: make(LAY_MATERIAL, { uSolids: { value: null }, uFloor: { value: new THREE.Vector3(0, -1, 0) } }, "lay"),
            down: make(DOWN_MATERIAL, { uSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 } }, "glow-down"),
            up: make(UP_MATERIAL, { uSrc: { value: null }, uBase: { value: null }, uTexel: { value: new THREE.Vector2() }, uSpread: { value: 1 } }, "glow-up"),
            finish: make(FINISH_MATERIAL, { uMain: { value: null }, uGlow: { value: null }, uQuiet: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uQuietK: { value: new THREE.Vector3() }, uAlpha: { value: 0 }, uAdd: { value: 0 }, uExposure: { value: 1 }, uAspect: { value: 1 }, uMask: { value: new THREE.Vector4() }, uWeave: S.uWeave }, "finish"),
            passage: make(PASSAGE_MATERIAL, { ...pick("uView", "uWeave", "uTime", "uPivot"), uPass: { value: new THREE.Vector4() } }, "passage"),
            moons: make(MOONS_MATERIAL, { ...pick("uView", "uTime", "uPx"), uRelief: { value: this.relief.rust?.texture ?? null } }, "moons"),
            lines: make(ORBITS_MATERIAL, pick("uView", "uEye", "uPivot", "uPath", "uPathLight", "uPx", "uTime", "uIn"), "orbits"),
            motes: make(MOTES_MATERIAL, pick("uView", "uEye", "uPivot", "uTouch", "uPath", "uPathLight", "uPx", "uTime", "uRate", "uBelt", "uIn"), "motes"),
            belt: make(BELT_MATERIAL, pick("uView", "uEye", "uPivot", "uTime", "uRate", "uBelt", "uStone", "uStoneNormal", "uVeins", "uShine", "uMelt"), "belt"),
            near: make(NEAR_MATERIAL, { ...pick("uView", "uEye", "uPivot", "uTime", "uStone", "uStoneNormal", "uVeins", "uShine", "uMelt"), uBelt: { value: new THREE.Vector4(1, 1, 0, 0) } }, "near-rocks"),
        };
        const add = (o, order, to = this.world) => {
            o.frustumCulled = false;
            o.renderOrder = order;
            o.matrixAutoUpdate = false;
            to.add(o);
        };
        const own = (g) => {
            this.geometries.push(g);
            return g;
        };
        this.sky = new THREE.Mesh(this.tri, this.m.sky);
        add(this.sky, 0);
        this.passage = new THREE.Mesh(this.tri, this.m.passage);
        add(this.passage, 90);
        add(new THREE.Mesh(own(buildOrbitLines()), this.m.lines), 1);
        this.system.worlds.forEach((world, i) => {
            const L = world.look;
            const place = { value: new THREE.Vector4() };
            const sun = { value: world.sun };
            const pxr = { value: 1 };
            const body = make(PLANET_MATERIAL, {
                uView: S.uView, uWeave: S.uWeave, uColour: { value: pictures.colour[L.surface] }, uRelief: { value: this.relief[L.surface].texture },
                uPlace: place, uReachOut: { value: L.aura > 0 ? 2.05 : 1 + L.airDepth * 9 + 0.12 }, uSpin: { value: new THREE.Vector4() }, uAxis: { value: world.axis }, uSun: sun,
                uEmber: { value: new THREE.Vector3(...L.ember) }, uAir: { value: new THREE.Vector3(...L.air) }, uCloud: { value: new THREE.Vector3(...L.cloud) }, uTone: { value: new THREE.Vector3(...L.tone) },
                uFault: { value: L.fault ? new THREE.Vector4(...L.fault, 1) : new THREE.Vector4() }, uWake: { value: 0 },
                uA: { value: new THREE.Vector4(L.emberGain, L.relief, L.gloss, L.sun) }, uB: { value: new THREE.Vector4(L.airDepth, L.airReach, L.cloudGain, L.aura) },
                uC: { value: new THREE.Vector4(world.presence.glow, world.presence.air, world.presence.halo, 1) },
                uRing: { value: world.ring ? new THREE.Vector4(world.ring.n.x, world.ring.n.y, world.ring.n.z, L.ring?.body ? 1 : 0) : new THREE.Vector4() },
                uRingR: { value: new THREE.Vector2(L.ring?.inner ?? 0, L.ring?.outer ?? 1) }, uPxR: pxr,
            }, `world-${world.id}`);
            const layers = [];
            const layer = (mesh, at) => {
                add(mesh, 10 + i * 4 + at);
                layers.push({ mesh, at });
                return mesh;
            };
            layer(new THREE.Mesh(this.quad, body), 0);
            let ring = null;
            if (L.ring && world.ring) {
                const profile = ringProfile(L.ring.seed);
                this.profiles.push(profile);
                ring = make(RING_MATERIAL, {
                    uView: S.uView, uWeave: S.uWeave, uTime: S.uTime, uProfile: { value: profile }, uPlace: place, uSun: sun, uPxR: pxr,
                    uN: { value: world.ring.n }, uU: { value: world.ring.u }, uV: { value: world.ring.v }, uIn: { value: new THREE.Vector3(...L.ring.inside) }, uOut: { value: new THREE.Vector3(...L.ring.outside) },
                    uRingR: body.uniforms.uRingR, uD: { value: new THREE.Vector4(L.ring.body, L.ring.light, 0, L.ring.seed) }, uForm: { value: new THREE.Vector2(1, 1) }, uKind: { value: { dust: 0, lines: 1, modules: 2 }[L.ring.kind ?? "dust"] },
                }, `ring-${world.id}`);
                layer(new THREE.Mesh(this.quad, ring), 1);
            }
            let crystals = null;
            if (L.crystals) {
                const material = make(CRYSTALS_MATERIAL, { uView: S.uView, uWeave: S.uWeave, uTime: S.uTime, uPlace: place, uSun: sun, uToView: { value: world.toView }, uAxis: { value: world.axis }, uTurn: { value: 0 }, uGrow: { value: 1 }, uLit: { value: 1 }, uWake: { value: 0 }, uDeep: { value: this.deep }, uCover: { value: WORLD_IDS.map(() => new THREE.Vector3(0, 0, -1)) } }, `crystals-${world.id}`);
                const mesh = new THREE.Mesh(own(crystalShapes()), material);
                add(mesh, 2, this.hard);
                crystals = { mesh, material };
            }
            let moons = null;
            const list = this.system.moons.filter((m) => m.host === world);
            if (list.length) {
                const g = own(new THREE.InstancedBufferGeometry());
                g.setAttribute("position", this.quad.getAttribute("position"));
                g.setIndex(this.quad.getIndex());
                const put = (name, size) => {
                    const a = new THREE.InstancedBufferAttribute(new Float32Array(list.length * size), size);
                    a.setUsage(THREE.DynamicDrawUsage);
                    g.setAttribute(name, a);
                    return a;
                };
                g.instanceCount = list.length;
                moons = { mesh: layer(new THREE.Mesh(g, this.m.moons), 2), place: put("iMoon", 4), host: put("iHost", 4), sun: put("iSun", 3), list };
            }
            this.parts.push({ world, body, ring, crystals, moons, layers });
        });
        add(new THREE.Mesh(this.tri, this.m.lay), 70);
        this.motes = new THREE.Points(own(buildMotes(quality)), this.m.motes);
        add(this.motes, 80);
        const rocks = BELT.rocks[quality];
        shapes.forEach((shape, i) => {
            const mesh = new THREE.Mesh(own(beltInstances(shape, Math.floor(rocks / shapes.length), i)), this.m.belt);
            this.belt.push(mesh);
            add(mesh, 1, this.hard);
        });
        this.near = own(nearInstances(boulder));
        this.nearMesh = new THREE.Mesh(this.near, this.m.near);
        add(this.nearMesh, 3, this.hard);
        this.stages = new Stages(make, S, boulder, quality, (o, order) => add(o, order, this.hard), add);
        this.geometries.push(...shapes, boulder, ...this.stages.geometries);
        this.kit = {
            quality, shared: S, tri: this.tri, quad: this.quad, boulder, make,
            colour: (s) => pictures.colour[s],
            relief: (s) => this.relief[s].texture,
            add: (o, order) => add(o, order),
            addSolid: (o, order) => add(o, order, this.hard),
        };
        this.screen = new THREE.Mesh(this.tri, this.m.finish);
        this.screen.name = "projects-picture";
        this.screen.frustumCulled = false;
        this.screen.renderOrder = 10;
        this.screen.raycast = () => { };
    }
    /** Takes a guest in: what it adds is compiled and its pictures are put on the card, piece by piece. Until then it is not drawn. */
    async receive(gl, make, breath) {
        const guest = make(this.kit);
        const rt = target(1, 1);
        const before = gl.getRenderTarget();
        guest.show(true);
        const wait = [];
        try {
            gl.setRenderTarget(rt);
            wait.push(gl.compileAsync(this.world, this.camera), gl.compileAsync(this.hard, this.camera));
        }
        finally {
            gl.setRenderTarget(before);
            guest.show(false);
        }
        await Promise.all(wait);
        rt.dispose();
        for (const t of guest.textures) {
            await breath();
            gl.initTexture(t);
        }
        this.guest = guest;
    }
    get hasGuest() {
        return !!this.guest;
    }
    /** Projects and Contact show the same picture; its targets are freed when neither does any more. */
    use(who) {
        this.users.add(who);
    }
    leave(who) {
        this.users.delete(who);
        if (!this.users.size)
            this.releaseTargets();
    }
    /** Compiles every program as it is drawn, off the page's thread where the browser can. Resolves when all are ready. */
    async compile(gl, scene, camera) {
        const rt = target(1, 1);
        const root = new THREE.Group();
        for (const k of ["weave", "assemble", "down", "up"]) {
            const mesh = new THREE.Mesh(this.tri, this.m[k]);
            mesh.frustumCulled = false;
            root.add(mesh);
        }
        const show = new THREE.Mesh(this.tri, this.m.finish);
        const previous = gl.getRenderTarget();
        const wait = [];
        // What only a visit shows is compiled now too, so that choosing a world for the first time costs nothing.
        this.stages.all(true);
        try {
            gl.setRenderTarget(rt);
            wait.push(gl.compileAsync(this.world, this.camera), gl.compileAsync(this.hard, this.camera), gl.compileAsync(root, this.camera, new THREE.Scene()));
            gl.setRenderTarget(previous);
            // three.js keys a program by the lights in view: with another chapter's lights still there, and alone.
            wait.push(gl.compileAsync(show, camera, scene), gl.compileAsync(show, camera, new THREE.Scene()));
        }
        finally {
            gl.setRenderTarget(previous);
            this.stages.all(false);
        }
        await Promise.all(wait);
        rt.dispose();
    }
    /** Puts the pictures on the graphics card one at a time, so no single frame of the page carries them all. */
    *upload(gl) {
        const P = this.pictures;
        for (const t of [P.gas, P.flow, P.strands, P.stone, P.stoneNormal, ...Object.values(P.colour)]) {
            gl.initTexture(t);
            yield;
        }
        for (const s of Object.keys(P.relief)) {
            gl.initTexture(P.relief[s]);
            yield;
            this.assemble(gl, s);
            yield;
        }
        this.drawWeave(gl);
    }
    assemble(gl, s) {
        const file = this.pictures.relief[s];
        this.m.assemble.uniforms.uFile.value = file;
        this.m.assemble.uniforms.uRows.value = this.relief[s].height;
        this.quietly(gl, () => this.run(gl, this.m.assemble, this.relief[s]));
        // The file has done its work on the card; its decoded picture stays, for a lost context.
        file.dispose();
    }
    drawWeave(gl) {
        if (this.weaveDrawn)
            return;
        this.weaveDrawn = true;
        this.quietly(gl, () => this.run(gl, this.m.weave, this.weave));
    }
    /** Runs a pass outside the page's own drawing and leaves the renderer as it was. */
    quietly(gl, draw) {
        const before = gl.getRenderTarget();
        const clear = gl.autoClear;
        gl.autoClear = false;
        draw();
        gl.setRenderTarget(before);
        gl.autoClear = clear;
    }
    resize(w, h) {
        if (this.targets && this.size.w === w && this.size.h === h)
            return;
        this.releaseTargets();
        this.size = { w, h };
        const down = [];
        const up = [];
        for (let i = 1; i <= LEVELS; i++) {
            const W = Math.max(2, Math.round(w / 2 ** i));
            const H = Math.max(2, Math.round(h / 2 ** i));
            down.push(target(W, H));
            if (i < LEVELS)
                up.push(target(W, H));
        }
        this.targets = { main: target(w, h), hard: target(w, h, { samples: PROJECTS_SCENE.samples[this.quality], depthBuffer: true }), down, up };
    }
    releaseTargets() {
        if (!this.targets)
            return;
        const { main, hard, down, up } = this.targets;
        for (const t of [main, hard, ...down, ...up])
            t.dispose();
        this.targets = null;
        this.m.finish.uniforms.uMain.value = null;
        this.m.finish.uniforms.uGlow.value = null;
        this.m.lay.uniforms.uSolids.value = null;
    }
    /** One frame of the archive. */
    draw(gl, f) {
        const L = f.layout;
        const full = L.w * f.dpr * L.h * f.dpr;
        const cut = Math.min(1, Math.sqrt(PROJECTS_SCENE.maxPixels[this.quality] / Math.max(1, full)));
        this.resize(Math.max(2, Math.round(L.w * f.dpr * cut)), Math.max(2, Math.round(L.h * f.dpr * cut)));
        const T = this.targets;
        const S = this.shared;
        const v4 = (u) => u.value;
        v4(S.uView).set(L.cx, L.cy, L.w / L.s, L.h / L.s);
        const px = this.size.h / (L.h / L.s);
        S.uPx.value = px;
        S.uTime.value = f.time;
        S.uPivot.value.set(f.eye.px, f.eye.py);
        v4(S.uTouch).set(f.touch.x, f.touch.y, f.touch.k * PROJECTS_SCENE.pointer.push, PROJECTS_SCENE.pointer.reach);
        // On a visit the loose things of the archive stay behind (visit.ts).
        const V = f.visit;
        const near = f.near * (V ? V.near : 1);
        v4(S.uBelt).set(f.belt.form, f.belt.light * (V ? 1 - 0.45 * V.way : 1), 0, 0);
        v4(S.uIn).set(f.motes.wind * (V ? V.lines : 1), f.motes.far, f.motes.near, f.motes.orbits * (V ? V.lines : 1));
        v4(this.m.near.uniforms.uBelt).set(1, near, 1 - near, 0);
        const C = this.guest ? f.cosmos : null;
        // On the way to Contact the eye draws back between them: they pass out of the frame at its corners.
        if (C)
            v4(this.m.near.uniforms.uBelt).set(1, 1, 1 - near, 1);
        this.nearMesh.visible = near > 0.001;
        for (const mesh of this.belt)
            mesh.visible = !C || f.belt.light > 0.02;
        this.motes.visible = !C || Math.max(f.motes.wind, f.motes.far, f.motes.near, f.motes.orbits) > 0.001;
        const seen = !C || f.nebula.light > 0.001 || f.star > 0.001;
        this.sky.visible = seen;
        this.guest?.set(C, L, f.time, px);
        this.passage.visible = !!f.passage;
        if (f.passage)
            v4(this.m.passage.uniforms.uPass).set(f.passage.travelled, f.passage.end, f.passage.light, 0);
        this.system.step(f.time, L.mode, f.eye, f.reveal, V, f.hovered, f.dt, C ? (w) => this.guest.settle(w, f.time) : undefined);
        v4(S.uEye).set(f.eye.back, f.eye.x, f.eye.y, 0);
        const visited = V ? this.system.worlds.find((w) => w.id === V.id) : null;
        this.stages.step(V, visited, L, f.speed);
        const sky = this.m.sky.uniforms;
        const star = project(f.eye, STAR.x, STAR.y, visited ? starApart(visited.home.depth) : 1, { x: 0, y: 0, k: 1 });
        let { scale, light } = f.nebula;
        let starLight = f.star;
        const wash = v4(sky.uWash);
        if (V) {
            // Far behind the world one comes to, the star and its nebula grow a little, then stand where the stage has them.
            const wide = 1 + (star.k - 1) * 0.55;
            const k = starFor(V, L.mode, star);
            scale *= wide * (1 - k) + V.stage.sky.spread * k;
            light *= 1 + (V.stage.sky.nebula - 1) * k;
            starLight *= 1 + (V.stage.sky.starLight - 1) * k;
            wash.set(...V.stage.sky.wash, V.stage.sky.washK * k);
        }
        else
            wash.set(0, 0, 0, 0);
        const floor = this.m.lay.uniforms.uFloor.value;
        if (V) {
            const at = V.stage.platform.place[L.mode].y + V.lower - V.scroll;
            const uv = (y) => 0.5 - (y - L.cy) / (L.h / L.s);
            floor.set(uv(at - 6), uv(at + 84), 0.93 * part(V.way, [0.5, 0.85]));
            this.deep.set(at - 4, at + 52, part(V.way, [0.5, 0.85]));
        }
        else {
            floor.set(0, -1, 0);
            this.deep.set(0, 1, 0);
        }
        v4(sky.uStar).set(star.x, star.y, star.k, starLight);
        v4(sky.uNeb).set(scale, NEBULA.strands * light, NEBULA.gas * light, f.nebula.radius);
        sky.uStarsIn.value = f.stars;
        for (const { world, body, ring, crystals, moons, layers } of this.parts) {
            // The worlds go round the star, so what is in front of what changes with time.
            for (const { mesh, at } of layers)
                mesh.renderOrder = 10 + world.rank * 4 + at;
            const u = body.uniforms;
            // A world that is not lit yet is still there, dark against the nebula; one far too small to see is not drawn.
            v4(u.uPlace).set(world.x, world.y, world.r, world.r * px > 0.3 ? world.there : 0);
            u.uWake.value = world.wake;
            const air = u.uAir.value.set(...world.look.air);
            if (V && world === visited)
                air.lerp(this.near_.set(...V.stage.air), part(V.way, [0.2, 0.75]));
            v4(u.uSpin).set(world.ground, world.clouds, f.time, 0);
            v4(u.uC).w = world.lit;
            // Small and far (Contact), their air is only a thin line.
            const thin = C ? 1 - C.worlds : 1;
            v4(u.uC).y = world.presence.air * (0.35 + 0.65 * thin);
            v4(u.uB).w = world.look.aura * thin;
            u.uPxR.value = Math.max(world.r * px, 0.5);
            if (ring && world.look.ring) {
                v4(ring.uniforms.uD).z = ((f.time / world.look.ring.period) * TAU) % TAU;
                ring.uniforms.uForm.value.set(world.ringForm, world.lit * (world.ringLight / world.look.ring.light) * (1 + 1.1 * world.wake));
                const n = world.ring.n;
                v4(u.uRing).set(n.x, n.y, n.z, world.look.ring.body > 0 ? 1 : 0);
            }
            if (crystals) {
                crystals.material.uniforms.uTurn.value = (world.ground - world.orbit.spin.start) * TAU;
                crystals.material.uniforms.uGrow.value = world.grown;
                crystals.material.uniforms.uLit.value = world.lit;
                crystals.material.uniforms.uWake.value = world.wake;
                crystals.mesh.visible = world.grown > 0 && world.r * px > 4;
                const cover = crystals.material.uniforms.uCover.value;
                this.system.worlds.forEach((o, i) => cover[i].set(o.x, o.y, o.rank > world.rank ? o.r : -1));
            }
            if (moons) {
                moons.list.forEach((m, i) => {
                    moons.place.setXYZW(i, m.x, m.y, m.r * smoothThere(world.there), m.spec.tint);
                    moons.host.setXYZW(i, world.x, world.y, m.behind ? world.r : 0, world.lit);
                    moons.sun.setXYZ(i, world.sun.x, world.sun.y, world.sun.z);
                });
                moons.place.needsUpdate = moons.host.needsUpdate = moons.sun.needsUpdate = true;
            }
        }
        if (this.nearFor !== L.mode) {
            this.nearFor = L.mode;
            placeNear(this.near, L.mode);
        }
        const before = gl.getRenderTarget();
        const clear = gl.autoClear;
        const colour = gl.getClearColor(this.clearColour);
        const alpha = gl.getClearAlpha();
        gl.autoClear = false;
        this.drawWeave(gl);
        gl.setRenderTarget(T.hard);
        gl.setClearColor(0x000000, 0);
        gl.clear(true, true, false);
        gl.render(this.hard, this.camera);
        this.m.lay.uniforms.uSolids.value = T.hard.texture;
        gl.setRenderTarget(T.main);
        // The sky covers everything; without it there is nothing to begin from but the dark.
        if (!seen)
            gl.clear(true, false, false);
        gl.render(this.world, this.camera);
        gl.setClearColor(colour, alpha);
        let src = T.main;
        T.down.forEach((t, i) => {
            const u = this.m.down.uniforms;
            u.uSrc.value = src.texture;
            u.uTexel.value.set(1 / src.width, 1 / src.height);
            u.uFirst.value = i === 0 ? 1 : 0;
            this.run(gl, this.m.down, t);
            src = t;
        });
        for (let i = LEVELS - 2; i >= 0; i--) {
            const u = this.m.up.uniforms;
            u.uSrc.value = src.texture;
            u.uBase.value = T.down[i].texture;
            u.uTexel.value.set(0.5 / src.width, 0.5 / src.height);
            u.uSpread.value = 0.95;
            this.run(gl, this.m.up, T.up[i]);
            src = T.up[i];
        }
        gl.setRenderTarget(before);
        gl.autoClear = clear;
        const F = this.m.finish.uniforms;
        F.uMain.value = T.main.texture;
        F.uGlow.value = src.texture;
        F.uAlpha.value = f.alpha;
        F.uAdd.value = f.add;
        F.uExposure.value = f.exposure;
        F.uAspect.value = L.w / L.h;
        if (f.mask)
            v4(F.uMask).set(f.mask.x / L.w, 1 - f.mask.y / L.h, f.mask.r / L.h, f.mask.k);
        else
            v4(F.uMask).set(0, 0, 0, -1);
        const k = F.uQuietK.value;
        F.uQuiet.value.forEach((v, i) => {
            const r = f.quiet[i];
            if (r)
                v.set(r.x / L.w, 1 - r.y / L.h, r.w / L.w, r.h / L.h);
            k.setComponent(i, r ? r.k * f.calm : 0);
        });
    }
    clearColour = new THREE.Color();
    /** Where on the page the visited world sinks behind its platform (design px: from, to), and how much. */
    deep = new THREE.Vector3();
    near_ = new THREE.Vector3();
    run(gl, material, to) {
        this.passMesh.material = material;
        gl.setRenderTarget(to);
        gl.render(this.pass, this.camera);
    }
    /** A lost context took the weave, the worlds' maps and the targets with it; they are made again. */
    contextRestored(gl) {
        this.weaveDrawn = false;
        this.releaseTargets();
        for (const s of Object.keys(this.relief)) {
            this.pictures.relief[s].needsUpdate = true;
            this.assemble(gl, s);
        }
    }
    dispose() {
        this.releaseTargets();
        this.guest?.dispose();
        this.weave.dispose();
        Object.values(this.relief).forEach((t) => t.dispose());
        this.profiles.forEach((t) => t.dispose());
        const P = this.pictures;
        [P.strands, P.gas, P.flow, P.stone, P.stoneNormal, ...Object.values(P.colour), ...Object.values(P.relief)].forEach(dropPicture);
        this.geometries.forEach((g) => g.dispose());
        this.materials.forEach((m) => m.dispose());
    }
}
/** The rocks' shapes. Building them is the chapter's longest piece of arithmetic, so it is done a shape at a time. */
export function* rockShapes(quality) {
    const belt = [];
    for (let i = 0; i < 3; i++) {
        belt.push(rockShape(77 + i * 13, quality === "low" ? 4 : 7, 13 + i * 3, 0.02));
        yield;
    }
    return { belt, boulder: rockShape(502, quality === "low" ? 18 : 52, 64, 0.062) };
}
