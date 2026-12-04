import { AXIS } from '../core/constants.js';
import { createVelocityTracker } from '../core/gesture.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Tunables
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Under this, the gesture is a click on an item; over it, the track takes the
// pointer and no click is emitted.
const DRAG_THRESHOLD = 4;
// Wheel events arrive in bursts with no end signal, so a settle is scheduled
// this long after the last one.
const WHEEL_IDLE_MS = 120;
// A wheel notch in line or page mode carries no pixel count of its own.
const LINE_HEIGHT = 16;
const PAGE_HEIGHT = 400;
const PAGE_STEP = 5;
const SLOT_SELECTOR = '.loopem-slot';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Factory
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const createInput = ({ container, axis, step, onDragStart, onDragMove, onDragEnd, onWheel, onWheelEnd, onNudge, onJump, onPick, onCommit, }) => {
    const velocity = createVelocityTracker();
    let pointerId = null;
    let origin = 0;
    let originAcross = 0;
    let dragging = false;
    let lastPosition = 0;
    let lastTime = 0;
    let pressedKey = Number.NaN;
    let wheelTimer = null;
    const along = (event) => axis === AXIS.HORIZONTAL ? event.clientX : event.clientY;
    const across = (event) => axis === AXIS.HORIZONTAL ? event.clientY : event.clientX;
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Pointer
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    const onPointerDown = (event) => {
        if (pointerId !== null || !event.isPrimary)
            return;
        pointerId = event.pointerId;
        origin = along(event);
        originAcross = across(event);
        lastPosition = origin;
        lastTime = event.timeStamp;
        dragging = false;
        // Capture retargets every later pointer event to the container, so the
        // pressed item can only be read here.
        pressedKey = slotKeyUnder(event.target);
        velocity.reset();
        velocity.sample(origin, event.timeStamp);
        // Capture stops a touch gesture scrolling the page, but does not guarantee
        // the release arrives: one that leaves the window, or that the browser takes
        // over for a native drag, can end without the container hearing it.
        container.setPointerCapture(event.pointerId);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerCancel);
        window.addEventListener('blur', onAbort);
    };
    const stopWatching = (id) => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
        window.removeEventListener('blur', onAbort);
        pointerId = null;
        if (container.hasPointerCapture(id))
            container.releasePointerCapture(id);
    };
    // An interrupted gesture still ends, and still ends at the speed it was
    // going: the flick was thrown before whatever cut it short.
    const onAbort = () => {
        if (pointerId === null)
            return;
        const wasDragging = dragging;
        stopWatching(pointerId);
        dragging = false;
        if (wasDragging)
            onDragEnd(-velocity.velocity(lastPosition, lastTime) / step());
    };
    const onPointerMove = (event) => {
        if (event.pointerId !== pointerId)
            return;
        const traveled = along(event) - origin;
        lastPosition = along(event);
        lastTime = event.timeStamp;
        velocity.sample(lastPosition, event.timeStamp);
        if (!dragging) {
            const sideways = across(event) - originAcross;
            if (Math.max(Math.abs(traveled), Math.abs(sideways)) < DRAG_THRESHOLD) {
                return;
            }
            // The first real movement decides whose gesture this is. Only touch can
            // be taken by the browser for a pan, so only touch has to give it up:
            // otherwise a diagonal swipe drags the track and scrolls the page at
            // once, and whichever the browser cancels arrives as a flick nobody threw.
            if (event.pointerType !== 'mouse' &&
                Math.abs(sideways) > Math.abs(traveled)) {
                stopWatching(pointerId);
                return;
            }
            dragging = true;
            onDragStart();
        }
        onDragMove(-traveled / step());
    };
    const onPointerUp = (event) => {
        if (event.pointerId !== pointerId)
            return;
        const wasDragging = dragging;
        stopWatching(event.pointerId);
        dragging = false;
        if (!wasDragging) {
            if (Number.isFinite(pressedKey))
                onPick(pressedKey);
            return;
        }
        onDragEnd(-velocity.velocity(along(event), event.timeStamp) / step());
    };
    // The browser took the gesture for a pan. Nobody threw the track, so it
    // settles where it stands rather than coasting on the speed it happened to
    // be carrying.
    const onPointerCancel = (event) => {
        if (event.pointerId !== pointerId)
            return;
        const wasDragging = dragging;
        stopWatching(event.pointerId);
        dragging = false;
        if (wasDragging)
            onDragEnd(0);
    };
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Wheel
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    const onWheelEvent = (event) => {
        // A track claims its own axis only, so scrolling the page over a
        // horizontal one still scrolls the page instead of trapping it. Holding
        // shift already arrives as deltaX, so a plain mouse keeps working.
        const raw = axis === AXIS.HORIZONTAL ? event.deltaX : event.deltaY;
        if (raw === 0)
            return;
        event.preventDefault();
        const pixels = raw * wheelScale(event.deltaMode);
        onWheel(pixels / step());
        if (wheelTimer)
            clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => {
            wheelTimer = null;
            onWheelEnd();
        }, WHEEL_IDLE_MS);
    };
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Keyboard
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    const BACK = axis === AXIS.HORIZONTAL ? 'ArrowLeft' : 'ArrowUp';
    const FORWARD = axis === AXIS.HORIZONTAL ? 'ArrowRight' : 'ArrowDown';
    const onKeyDown = (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey)
            return;
        switch (event.key) {
            case BACK:
                onNudge(-1);
                break;
            case FORWARD:
                onNudge(1);
                break;
            case 'PageUp':
                onNudge(-PAGE_STEP);
                break;
            case 'PageDown':
                onNudge(PAGE_STEP);
                break;
            case 'Home':
                onJump('first');
                break;
            case 'End':
                onJump('last');
                break;
            case 'Enter':
            case ' ':
                onCommit();
                break;
            default:
                return;
        }
        event.preventDefault();
    };
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Wiring
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    // A native drag would take the pointer stream with it and never hand back a
    // release, leaving the gesture open forever.
    const onDragStartEvent = (event) => event.preventDefault();
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('lostpointercapture', onAbort);
    container.addEventListener('dragstart', onDragStartEvent);
    container.addEventListener('wheel', onWheelEvent, { passive: false });
    container.addEventListener('keydown', onKeyDown);
    return {
        destroy: () => {
            if (wheelTimer)
                clearTimeout(wheelTimer);
            if (pointerId !== null)
                stopWatching(pointerId);
            container.removeEventListener('pointerdown', onPointerDown);
            container.removeEventListener('lostpointercapture', onAbort);
            container.removeEventListener('dragstart', onDragStartEvent);
            container.removeEventListener('wheel', onWheelEvent);
            container.removeEventListener('keydown', onKeyDown);
        },
    };
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Helpers
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
const slotKeyUnder = (target) => {
    if (!(target instanceof Element))
        return Number.NaN;
    const slot = target.closest(SLOT_SELECTOR);
    return slot instanceof HTMLElement
        ? Number(slot.dataset.loopemKey)
        : Number.NaN;
};
const wheelScale = (deltaMode) => {
    if (deltaMode === WheelEvent.DOM_DELTA_LINE)
        return LINE_HEIGHT;
    if (deltaMode === WheelEvent.DOM_DELTA_PAGE)
        return PAGE_HEIGHT;
    return 1;
};
