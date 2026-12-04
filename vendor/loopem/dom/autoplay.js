const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const createAutoplay = ({ interval, onAdvance, }) => {
    let timer = null;
    const pause = () => {
        if (timer === null)
            return;
        clearTimeout(timer);
        timer = null;
    };
    return {
        play: () => {
            pause();
            timer = setTimeout(() => {
                timer = null;
                onAdvance();
            }, interval);
        },
        pause,
    };
};
export const prefersReducedMotion = () => typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches;
