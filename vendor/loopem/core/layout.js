import { AXIS, BEND } from './constants.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Defaults
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const DEFAULT_SPACING = 72;
const DEFAULT_RADIUS = 360;
const DEFAULT_FALLOFF = 1;
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Factories
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const createLineLayout = ({ spacing = DEFAULT_SPACING, axis = AXIS.HORIZONTAL, minScale = 1, minOpacity = 1, falloff = DEFAULT_FALLOFF, } = {}) => {
    return (d) => ({
        ...onAxis(d * spacing, 0, axis),
        rotate: 0,
        scale: rampTo(minScale, d, falloff),
        opacity: rampTo(minOpacity, d, falloff),
        z: -Math.abs(d),
    });
};
export const createArcLayout = ({ spacing = DEFAULT_SPACING, radius = DEFAULT_RADIUS, axis = AXIS.HORIZONTAL, bend, tilt = false, minScale = 1, minOpacity = 1, falloff = DEFAULT_FALLOFF, } = {}) => {
    if (radius === 0) {
        throw new Error('createArcLayout: radius must not be 0. Use createLineLayout for a straight track, or a large radius for a gentle curve.');
    }
    // Spacing is arc length, so it measures the same here as on a line — and a
    // large enough radius degrades into one.
    const reach = Math.abs(radius);
    const anglePerItem = spacing / reach;
    const side = bendSign(bend, axis);
    return (d) => {
        const angle = d * anglePerItem;
        return {
            ...onAxis(reach * Math.sin(angle), side * reach * (1 - Math.cos(angle)), axis),
            rotate: tilt ? (side * angle * 180) / Math.PI : 0,
            scale: rampTo(minScale, d, falloff),
            opacity: rampTo(minOpacity, d, falloff),
            z: -Math.abs(d),
        };
    };
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Helpers
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// `along` runs down the track, `across` is the curve's departure from it.
const onAxis = (along, across, axis) => axis === AXIS.HORIZONTAL ? { x: along, y: across } : { x: across, y: along };
// The side each axis flips toward. A bend naming the other axis matches nothing
// and leaves the default side standing.
const FLIPPED = {
    [AXIS.HORIZONTAL]: BEND.UP,
    [AXIS.VERTICAL]: BEND.LEFT,
};
const bendSign = (bend, axis) => bend === FLIPPED[axis] ? -1 : 1;
const rampTo = (target, d, falloff) => {
    if (target === 1 || falloff <= 0)
        return 1;
    return 1 + (target - 1) * Math.min(Math.abs(d) / falloff, 1);
};
