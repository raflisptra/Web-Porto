// How far a track taller than the viewport has been scrolled through, 0 to 1.
// A track no taller than the viewport never moves, so it reads as 0.
export const scrollProgress = (top, height, viewport) => {
    const range = height - viewport;
    return range > 0 ? Math.min(Math.max(-top / range, 0), 1) : 0;
};
// Hands the picker to the page: scrolling through `track` scrubs the offset.
// Pair it with a `position: sticky` picker inside a tall track, so the items
// stay put while the page moves them.
//
// The picker stops taking input for as long as it is linked, and `destroy`
// leaves it that way — call `setInteractive(true)` to hand it back.
export const linkToScroll = (picker, track, { from = 0, to = picker.getCount() - 1 } = {}) => {
    let frame = 0;
    picker.setInteractive(false);
    const sync = () => {
        frame = 0;
        const { top, height } = track.getBoundingClientRect();
        const progress = scrollProgress(top, height, window.innerHeight);
        picker.seek(from + progress * (to - from));
    };
    // Scroll fires faster than the screen repaints, and on a phone it fires while
    // the compositor is already moving the page, so the measure and the draw are
    // worth a frame's wait.
    const request = () => {
        if (frame === 0)
            frame = requestAnimationFrame(sync);
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    sync();
    return {
        destroy: () => {
            if (frame !== 0)
                cancelAnimationFrame(frame);
            removeEventListener('scroll', request);
            removeEventListener('resize', request);
        },
    };
};
