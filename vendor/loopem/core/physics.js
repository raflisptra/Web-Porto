import { clamp } from './math.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Tunables
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Below these, in item units and item units per second, motion is invisible.
const SETTLE_OFFSET = 0.002;
const SETTLE_VELOCITY = 0.02;
const MIN_FRICTION = 1e-6;
const MAX_FRICTION = 0.999;
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Spring
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// The closed form of a critically damped spring: exact at any dt, so frame rate
// cannot change where it lands, and it never bounces past its item.
export const stepSpring = ({ motion, target, stiffness, dt, }) => {
    const displacement = motion.offset - target;
    const slope = motion.velocity + stiffness * displacement;
    const decay = Math.exp(-stiffness * dt);
    const carried = displacement + slope * dt;
    return {
        offset: target + carried * decay,
        velocity: (slope - stiffness * carried) * decay,
    };
};
export const isSettled = (motion, target) => Math.abs(motion.offset - target) < SETTLE_OFFSET &&
    Math.abs(motion.velocity) < SETTLE_VELOCITY;
// Matching the spring's decay rate to the friction used to pick the target
// makes a settle retrace the coast the flick would have taken on its own.
export const stiffnessFor = (friction) => -Math.log(clamp(friction, MIN_FRICTION, MAX_FRICTION));
