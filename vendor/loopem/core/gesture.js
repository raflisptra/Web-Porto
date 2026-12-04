import { LOOP_MODE } from './constants.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Tunables
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Only the tail of a gesture says where it was going; anything older describes
// a direction the finger may already have abandoned.
const VELOCITY_WINDOW_MS = 80;
// How far past the first or last item a clamped track can be pulled, in items.
const RUBBER_LIMIT = 1.4;
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Velocity
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const createVelocityTracker = () => {
    let samples = [];
    return {
        sample: (position, time) => {
            samples.push({ position, time });
            samples = samples.filter((s) => time - s.time <= VELOCITY_WINDOW_MS);
        },
        velocity: (position, time) => {
            if (samples.length === 0)
                return 0;
            // The oldest point still inside the window gives a steady average. When
            // the gesture outran its own events and nothing is left in the window,
            // the newest point is all there is to measure against.
            const reference = samples.find((s) => time - s.time <= VELOCITY_WINDOW_MS) ??
                samples[samples.length - 1];
            const elapsed = time - reference.time;
            if (elapsed <= 0)
                return 0;
            return ((position - reference.position) / elapsed) * 1000;
        },
        reset: () => {
            samples = [];
        },
    };
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Ends of a clamped track
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Gives less the harder it is pulled, approaching `limit` but never passing it.
export const rubberBand = (overshoot, limit = RUBBER_LIMIT) => (overshoot * limit) / (limit + Math.abs(overshoot));
// A wrapped track has no ends to resist; a clamped one goes soft past them.
export const constrainOffset = ({ offset, count, loop, }) => {
    if (loop === LOOP_MODE.WRAP || count === 0)
        return offset;
    const last = count - 1;
    if (offset < 0)
        return rubberBand(offset);
    if (offset > last)
        return last + rubberBand(offset - last);
    return offset;
};
