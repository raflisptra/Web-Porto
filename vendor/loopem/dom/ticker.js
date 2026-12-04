// A frame gap longer than this means the page was backgrounded or the main
// thread stalled; advancing motion by the real elapsed time would teleport it.
const MAX_FRAME_SECONDS = 0.064;
export const createTicker = ({ onFrame }) => {
    let handle = null;
    let previous = 0;
    const frame = (now) => {
        const dt = Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
        previous = now;
        handle = onFrame(dt) ? requestAnimationFrame(frame) : null;
    };
    return {
        start: () => {
            if (handle !== null)
                return;
            previous = performance.now();
            handle = requestAnimationFrame(frame);
        },
        stop: () => {
            if (handle === null)
                return;
            cancelAnimationFrame(handle);
            handle = null;
        },
        isRunning: () => handle !== null,
    };
};
