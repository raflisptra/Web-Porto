import { AXIS } from '../core/constants.js';
import { clamp } from '../core/math.js';
// A wallet: the deck waits below and behind, each card showing a sliver of
// itself under the last, and the one in front pulls up and out of the way.
//
// Which way round is not a free choice — on a vertical track the next item sits
// below, so the deck has to, or the cards travel against the finger.
export const stack = ({ slide = 140, offset = 34, depth = 50, shrink = 0.05, reach = 4, perspective = 900, } = {}) => ({
    layout: (d) => {
        // Both ramp from zero at the center, so neither steps as d crosses it —
        // which a sign test on d would.
        const waiting = clamp(d, 0, reach);
        const leaving = Math.max(-d, 0);
        return {
            x: 0,
            y: waiting * offset - leaving * slide,
            z: (leaving - waiting) * depth,
            rotate: 0,
            scale: 1 - waiting * shrink,
            opacity: Math.min(1 - clamp(leaving, 0, 1), 1 - clamp(d - reach + 1, 0, 1)),
        };
    },
    spacing: slide,
    overscan: 4,
    perspective,
    axis: AXIS.VERTICAL,
});
