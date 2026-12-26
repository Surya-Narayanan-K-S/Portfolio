import { takeProjectsRig } from "@/three/scenes/projects/prepare";
import { Cosmos, loadCosmos } from "./cosmos";
/**
 * Contact: its picture is Projects' (projects/prepare.ts holds the session's one rig) with the larger sky as a guest in it. The guest is made
 * once for a rig: whoever asks first (the preparer, or the scene) does the work, and the other waits for the same promise.
 */
const guests = new WeakMap();
const breath = () => new Promise((r) => setTimeout(r, 0));
export const contactPrepareReport = { state: "idle", ms: 0 };
export function takeContactRig(gl, quality, scene, camera) {
    const taken = takeProjectsRig(gl, quality, scene, camera);
    const ready = taken.ready.then((rig) => {
        const hit = guests.get(rig);
        if (hit)
            return hit;
        const R = contactPrepareReport;
        R.state = "running";
        const t0 = performance.now();
        const made = loadCosmos(quality)
            .then((pictures) => rig.receive(gl, (kit) => new Cosmos(kit, pictures), breath))
            .then(() => {
            R.state = "ready";
            R.ms = performance.now() - t0;
            console.debug(`[contact] prepared in ${R.ms.toFixed(0)} ms`);
            return rig;
        }, (error) => {
            R.state = "failed";
            guests.delete(rig);
            throw error;
        });
        guests.set(rig, made);
        return made;
    });
    return { ready, done: taken.done };
}
