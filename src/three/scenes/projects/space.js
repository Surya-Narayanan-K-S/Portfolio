import { STAR } from "@/config/projects";
export function project(eye, x, y, depth, out) {
    const d = Math.max(depth + eye.back, 1e-3);
    out.x = eye.px + ((x - eye.px) * depth - eye.x) / d;
    out.y = eye.py + ((y - eye.py) * depth - eye.y) / d;
    out.k = depth / d;
    return out;
}
/** The same in a shader: xy the place on the screen, z the scale. */
export const SPACE_GLSL = /* glsl */ `
uniform vec4 uEye;       // back, side x, side y
uniform vec2 uPivot;     // where parallel lines meet
const vec2 STAR = vec2(${STAR.x.toFixed(1)}, ${STAR.y.toFixed(1)});
// What the eye has passed has the scale 0.
vec3 seenAt(vec2 p, float depth) {
  float d = depth + uEye.x;
  return vec3(uPivot + ((p - uPivot) * depth - uEye.yz) / max(d, 0.001), d > 0.04 * depth ? depth / d : 0.0);
}
`;
/**
 * The pointer's local touch: what is near it gives way a little and turns round it, and comes back when it is gone (rig.ts eases the
 * strength). Nothing else ever follows the pointer.
 */
export const TOUCH_GLSL = /* glsl */ `
uniform vec4 uTouch;     // place (design px), strength, reach
vec2 touched(vec2 p, float share) {
  vec2 d = p - uTouch.xy;
  float n = exp(-dot(d, d) / (uTouch.w * uTouch.w));
  return (normalize(d + 0.001) + 0.7 * normalize(vec2(-d.y, d.x) + 0.001)) * n * uTouch.z * share;
}
`;
