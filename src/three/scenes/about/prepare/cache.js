const slots = new Map();
/** How long a replaced value is kept (ms): long enough for every component to have re-rendered with its replacement. */
const RELEASE_AFTER = 2000;
export function prepared(slot, key, build, dispose) {
    const held = slots.get(slot);
    if (held && held.key === key)
        return held.value;
    const value = build();
    slots.set(slot, { key, value, dispose: dispose });
    if (held)
        setTimeout(() => held.dispose(held.value), RELEASE_AFTER);
    return value;
}
/** Whether a slot already holds the value for `key` (the preparation skips it then). */
export function isPrepared(slot, key) {
    return slots.get(slot)?.key === key;
}
/** Frees every cached value (the 3D view is going away). */
export function releasePrepared() {
    for (const s of slots.values())
        s.dispose(s.value);
    slots.clear();
}
