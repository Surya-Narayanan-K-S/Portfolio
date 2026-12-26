import * as THREE from "three";
export const part = (t, [a, b]) => {
    const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return k * k * (3 - 2 * k);
};
/** Starts from rest and comes to rest with no push at either end. */
const glide = (t, [a, b]) => {
    const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return k * k * k * (k * (k * 6 - 15) + 10);
};
/** Up to its thickest, and away. */
const swell = (t, [a, m, b]) => (t < m ? part(t, [a, m]) : 1 - part(t, [m, b]));
export function visitAt(out, phase, t) {
    const { enter: E, leave: L, awake, round } = out.stage;
    if (phase === "leaving") {
        out.back = true;
        out.way = 1 - glide(t, L.travel);
        out.wake = awake * (1 - part(t, [L.travel[1] - 2, L.travel[1]]));
        out.others = part(t, L.others);
        out.gather = 0;
        out.air = 0.55 * swell(t, L.air);
        out.passing = -t;
        out.platform = 1 - glide(t, L.platform);
        out.lights = 1 - part(t, [L.platform[0] - 0.4, L.platform[1] - 1]);
        out.ground = 1 - part(t, [L.platform[0], L.platform[1] + 0.3]);
        out.turn = round * out.way;
        out.near = part(t, [L.travel[1] - 2.2, L.travel[1]]);
        out.lines = part(t, [L.travel[1] - 2.4, L.travel[1] - 0.2]);
        return;
    }
    if (phase === "inside")
        t = E.seconds;
    out.back = false;
    out.way = glide(t, E.travel);
    out.wake = part(t, E.wake) * (1 - (1 - awake) * part(t, [E.air[1], E.seconds]));
    out.others = 1 - part(t, E.others);
    out.gather = part(t, [E.gather[0], E.gather[0] + 1.2]) * (1 - part(t, [E.gather[1] - 1.4, E.gather[1]]));
    out.air = swell(t, E.air);
    out.passing = t;
    out.platform = 1 - (1 - part(t, E.platform)) * (1 - glide(t, E.platform));
    out.lights = part(t, E.lights);
    out.ground = part(t, E.ground);
    out.turn = round * out.way;
    out.near = 1 - part(t, [E.travel[0], E.travel[0] + 2.4]);
    out.lines = 1 - part(t, [E.travel[0] - 0.5, E.travel[0] + 1.6]);
}
const pose = { x: 0, y: 0, r: 0 };
/** Where the chosen world is seen now: a curve through the stage's two points (radii are led by their logarithm: an even approach). */
export function poseAt(v, mode, home) {
    const { near, over, place } = v.stage.way[mode];
    const u = v.way;
    const w = 1 - u;
    const a = w * w * w;
    const d = u * u * u;
    const b = 3 * w * w * u;
    const c = 3 * w * u * u;
    // On the way back: straight out, without dipping over its edge again.
    const f = v.back ? place : over;
    const g = v.back ? home : near;
    const gr = v.back ? home.r * 1.5 : near.r;
    pose.x = a * home.x + b * g.x + c * f.x + d * place.x;
    pose.y = a * home.y + b * g.y + c * (f.y + (v.back ? v.lower : 0)) + d * (place.y + v.lower);
    pose.r = Math.exp(a * Math.log(home.r) + b * Math.log(gr) + c * Math.log(f.r) + d * Math.log(place.r));
    pose.y -= v.scroll * 0.4 * part(u, [0, 1]);
    return pose;
}
/** The point the world is seen so from: written into `eye`. */
export function eyeFor(eye, home, seen) {
    const d = (home.depth * home.r) / seen.r;
    eye.back = d - home.depth;
    eye.x = (home.x - eye.px) * home.depth - (seen.x - eye.px) * d;
    eye.y = (home.y - eye.py) * home.depth - (seen.y - eye.py) * d;
}
/**
 * How far away the others count as on the way (at the archive's own point of view any distance shows the same picture). What lies beyond the
 * chosen world stays well beyond it, and what lies before it passes by.
 */
export function apart(depth, chosen) {
    const k = depth / chosen;
    return chosen * (k >= 1 ? 1.4 + (k - 1) * 2.2 : Math.max(0.2, k * 0.86));
}
/** The star is behind every world one can travel to. */
export const starApart = (chosen) => chosen * 2.6;
/** Leads the star from where the way would have it to the stage's own place for it, far off. */
export function starFor(v, mode, seen) {
    const s = v.stage.sky.star[mode];
    const k = part(v.way, [0.25, 0.95]);
    seen.x += (s.x - seen.x) * k;
    seen.y += (s.y - v.scroll * 0.15 - seen.y) * k;
    seen.k = Math.exp(Math.log(Math.min(seen.k, 1.6)) * (1 - k) + Math.log(s.k) * k);
    return k;
}
const lamp = new THREE.Vector3();
/** The world's light on the way: from the star's true side to the showcase's. */
export function lightFor(v, sun) {
    const k = part(v.way, [0.15, 0.85]);
    sun.lerp(lamp.set(...v.stage.light).normalize(), k).normalize();
    return k;
}
export const makeVisit = (id, stage) => ({ id, stage, way: 0, back: false, wake: 0, others: 1, gather: 0, air: 0, passing: 0, platform: 0, lights: 0, ground: 0, turn: 0, near: 1, lines: 1, scroll: 0, lower: 0 });
