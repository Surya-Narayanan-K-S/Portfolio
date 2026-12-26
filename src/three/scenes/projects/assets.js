import * as THREE from "three";
import { PROJECTS_SCENE } from "@/config/projects";
import { LOOKS, WORLD_IDS } from "@/config/projectWorlds";
/**
 * Projects: its pictures. They are fetched and decoded off the page's thread, and never through three's loading manager: the opening's
 * progress (state/loadProgress.ts) counts only what Arrival needs.
 */
const ROOT = "/assets/projects/";
const STONE = "/assets/arrival/floaters/";
async function bitmap(url, scale) {
    const response = await fetch(url);
    if (!response.ok)
        throw new Error(`${url}: ${response.status}`);
    const blob = await response.blob();
    const plain = { premultiplyAlpha: "none", colorSpaceConversion: "none" };
    const full = await createImageBitmap(blob, plain);
    if (scale >= 1)
        return full;
    const small = await createImageBitmap(full, { ...plain, resizeWidth: Math.round(full.width * scale), resizeHeight: Math.round(full.height * scale), resizeQuality: "high" });
    full.close();
    return small;
}
export async function picture(url, kind = {}) {
    const image = await bitmap(url, kind.scale ?? 1);
    const t = new THREE.Texture(image);
    t.flipY = false; // the first row is the top, everywhere in this chapter
    t.wrapS = kind.wrapS ?? THREE.RepeatWrapping;
    t.wrapT = kind.wrapT ?? THREE.ClampToEdgeWrapping;
    t.colorSpace = kind.colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.generateMipmaps = kind.mips ?? true;
    t.minFilter = t.generateMipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = t.generateMipmaps ? 4 : 1;
    t.needsUpdate = true;
    return t;
}
export async function loadPictures(quality) {
    const scale = PROJECTS_SCENE.maps[quality];
    const mirror = { wrapS: THREE.MirroredRepeatWrapping, wrapT: THREE.MirroredRepeatWrapping };
    const surfaces = [...new Set(WORLD_IDS.map((id) => LOOKS[id].surface))];
    const all = (make) => Promise.all(surfaces.map(async (s) => [s, await make(s)])).then((e) => Object.fromEntries(e));
    const [strands, gas, flow, stone, stoneNormal, colour, relief] = await Promise.all([
        picture(`${ROOT}nebula_strands.webp`, { ...mirror, scale: Math.max(scale, 0.6) }),
        picture(`${ROOT}nebula_gas.webp`, { ...mirror, mips: false }),
        picture(`${ROOT}nebula_flow.png`, { ...mirror, mips: false }),
        picture(`${STONE}rock_diff_1k.jpg`, { wrapT: THREE.RepeatWrapping, colour: true }),
        picture(`${STONE}rock_nor_gl_1k.jpg`, { wrapT: THREE.RepeatWrapping }),
        all((s) => picture(`${ROOT}planets/${s}_colour.webp`, { colour: true, scale })),
        all((s) => picture(`${ROOT}planets/${s}_relief.webp`, { mips: false, scale })),
    ]);
    return { strands, gas, flow, stone, stoneNormal, colour, relief };
}
/** Frees a picture and its decoded image. */
export function dropPicture(t) {
    t.dispose();
    t.image?.close?.();
}
