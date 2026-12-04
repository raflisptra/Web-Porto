import { LOOP_MODE } from './constants.js';
import { clamp, wrapIndex } from './math.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Reading the track
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Cost follows the window, never `count`.
export const visibleSlots = ({ offset, count, radius, loop, }) => {
    if (count <= 0 || radius < 0)
        return [];
    const slots = [];
    const first = Math.ceil(offset - radius);
    const last = Math.floor(offset + radius);
    for (let key = first; key <= last; key++) {
        if (loop === LOOP_MODE.CLAMP && (key < 0 || key >= count))
            continue;
        slots.push({ key, index: wrapIndex(key, count), d: key - offset });
    }
    return slots;
};
export const activeIndexAt = (offset, count) => wrapIndex(Math.round(offset), count);
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Settling
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Where a flick coasts to a stop: the area under its decay curve, which is
// velocity over decay rate.
export const projectRest = ({ offset, velocity, friction, }) => {
    if (velocity === 0 || friction <= 0 || friction >= 1)
        return offset;
    return offset + velocity / -Math.log(friction);
};
// Projecting before rounding is what lets one gesture cover one item or fifty.
export const snapTarget = ({ offset, velocity, friction, count, loop, }) => {
    const target = Math.round(projectRest({ offset, velocity, friction }));
    return loop === LOOP_MODE.CLAMP ? clamp(target, 0, count - 1) : target;
};
