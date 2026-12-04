import { AXIS, LAYOUT, LOOP_MODE, SELECT_MODE, } from '../core/constants.js';
import { constrainOffset } from '../core/gesture.js';
import { createArcLayout, createLineLayout, DEFAULT_SPACING, } from '../core/layout.js';
import { clamp, wrapIndex } from '../core/math.js';
import { isSettled, stepSpring, stiffnessFor, } from '../core/physics.js';
import { activeIndexAt, snapTarget, visibleSlots } from '../core/track.js';
import { createAutoplay, prefersReducedMotion } from './autoplay.js';
import { createInput } from './input.js';
import { createRenderer } from './renderer.js';
import { injectStyles } from './styles.js';
import { createTicker } from './ticker.js';
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Tunables
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
const CONTAINER_CLASS = 'loopem';
const TRACK_CLASS = 'loopem-track';
const MOVING_CLASS = 'loopem-moving';
const INTERACTIVE_CLASS = 'loopem-interactive';
const DEFAULT_STIFFNESS = 12;
const DEFAULT_FRICTION = 0.02;
const DEFAULT_OVERSCAN = 2;
// A caller scrubbing `seek` gives no end signal, so the track counts as still
// this long after the last call.
const SEEK_IDLE_MS = 120;
// Distance to the vanishing point. Layouts using `z` only for stacking return
// single digits, which at this depth is imperceptible.
const DEFAULT_PERSPECTIVE = 1200;
// A coast approaches its target asymptotically and would spend seconds crossing
// the last pixel. Within this many items, the brisker settle spring takes over.
const HANDOFF_ITEMS = 1;
let instances = 0;
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Factory
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const createPicker = (container, { items: initialItems, renderItem, layout: layoutOption = LAYOUT.LINE, spacing, radius, bend, tilt, axis = AXIS.HORIZONTAL, loop = LOOP_MODE.WRAP, minScale, minOpacity, falloff, overscan = DEFAULT_OVERSCAN, stiffness = DEFAULT_STIFFNESS, friction = DEFAULT_FRICTION, perspective = DEFAULT_PERSPECTIVE, fade = 0, select: selectMode = SELECT_MODE.AUTO, initialIndex = 0, autoplay: autoplayInterval, interactive: initialInteractive = true, }) => {
    injectStyles();
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  State
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    const layout = resolveLayout();
    const activeId = `loopem-active-${++instances}`;
    const coastStiffness = stiffnessFor(friction);
    const listeners = {
        change: new Set(),
        settle: new Set(),
        select: new Set(),
        move: new Set(),
        slots: new Set(),
    };
    const snapshots = {
        change: () => ({ index: activeIndex, item: items[activeIndex] }),
        settle: () => ({ index: activeIndex, item: items[activeIndex] }),
        select: () => ({ index: selectedIndex, item: items[selectedIndex] }),
        move: () => ({ offset: motion.offset }),
        slots: () => ({ slots: renderer.mounted() }),
    };
    let items = initialItems;
    let count = items.length;
    let motion = { offset: initialIndex, velocity: 0 };
    let target = initialIndex;
    let springStiffness = stiffness;
    let activeIndex = activeIndexAt(initialIndex, count);
    let selectedIndex = activeIndex;
    let visibleRadius = overscan;
    let dragOrigin = 0;
    let coasting = false;
    let seekTimer = null;
    // Reasons overlap — a pointer can rest on the track, drag it, and leave the
    // page hidden at once. Autoplay resumes only when every reason has gone.
    const holds = new Set();
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Setup
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    const ownsFocus = !container.hasAttribute('tabindex');
    container.classList.add(CONTAINER_CLASS);
    if (fade > 0) {
        const along = axis === AXIS.HORIZONTAL ? '90deg' : '180deg';
        const mask = `linear-gradient(${along}, transparent, #000 ${fade}px, #000 calc(100% - ${fade}px), transparent)`;
        container.style.maskImage = mask;
        // Chrome only dropped the prefix in 120; without this, `fade` silently
        // does nothing on anything older.
        container.style.setProperty('-webkit-mask-image', mask);
    }
    const track = document.createElement('div');
    track.className = TRACK_CLASS;
    track.style.perspective = perspective > 0 ? `${perspective}px` : 'none';
    container.appendChild(track);
    const renderer = createRenderer({
        track,
        activeId,
        renderSlot: renderItem
            ? (slotIndex) => renderItem(items[slotIndex], slotIndex)
            : undefined,
        onMountedChange: () => emit('slots', { slots: renderer.mounted() }),
    });
    const ticker = createTicker({
        onFrame: (dt) => {
            if (coasting && Math.abs(motion.offset - target) < HANDOFF_ITEMS) {
                coasting = false;
                springStiffness = stiffness;
            }
            motion = stepSpring({ motion, target, stiffness: springStiffness, dt });
            if (!isSettled(motion, target)) {
                draw();
                return true;
            }
            motion = { offset: target, velocity: 0 };
            draw();
            settle();
            return false;
        },
    });
    const inputParams = {
        container,
        axis,
        step: () => spacing ?? DEFAULT_SPACING,
        onDragStart: () => {
            ticker.stop();
            hold('motion');
            dragOrigin = motion.offset;
            container.classList.add(MOVING_CLASS);
        },
        onDragMove: (delta) => {
            motion = { offset: constrain(dragOrigin + delta), velocity: 0 };
            draw();
        },
        onDragEnd: (velocity) => {
            motion = { ...motion, velocity };
            coasting = true;
            moveTo(snapTarget({ offset: motion.offset, velocity, friction, count, loop }), coastStiffness);
        },
        onWheel: (delta) => {
            ticker.stop();
            container.classList.add(MOVING_CLASS);
            motion = { offset: constrain(motion.offset + delta), velocity: 0 };
            draw();
        },
        onWheelEnd: () => moveTo(bounded(Math.round(motion.offset)), stiffness),
        onNudge: nudge,
        onJump: (edge) => moveTo(offsetFor(edge === 'first' ? 0 : count - 1), stiffness),
        onPick: (key) => {
            moveTo(bounded(key), stiffness);
            choose(wrapIndex(key, count));
        },
        onCommit: () => choose(activeIndex),
    };
    let input = null;
    // The widget roles go with the input. A listbox that takes focus and then
    // answers to nothing tells a screen reader something untrue.
    function setInteractive(next) {
        container.classList.toggle(INTERACTIVE_CLASS, next);
        renderer.setInteractive(next);
        // Claim one axis only, the same rule the wheel follows: a vertical swipe
        // over a horizontal track has to reach the page behind it.
        container.style.touchAction = next
            ? axis === AXIS.HORIZONTAL
                ? 'pan-y'
                : 'pan-x'
            : '';
        if (next) {
            input ??= createInput(inputParams);
            container.setAttribute('role', 'listbox');
            container.setAttribute('aria-orientation', axis);
            container.setAttribute('aria-activedescendant', activeId);
            if (ownsFocus)
                container.tabIndex = 0;
            return;
        }
        input?.destroy();
        input = null;
        container.removeAttribute('role');
        container.removeAttribute('aria-orientation');
        container.removeAttribute('aria-activedescendant');
        if (ownsFocus)
            container.removeAttribute('tabindex');
    }
    setInteractive(initialInteractive);
    const autoplay = autoplayInterval && !prefersReducedMotion()
        ? createAutoplay({ interval: autoplayInterval, onAdvance: advance })
        : null;
    const onPointerEnter = () => hold('hover');
    const onPointerLeave = () => release('hover');
    const onVisibility = () => document.hidden ? hold('hidden') : release('hidden');
    if (autoplay) {
        container.addEventListener('pointerenter', onPointerEnter);
        container.addEventListener('pointerleave', onPointerLeave);
        document.addEventListener('visibilitychange', onVisibility);
    }
    const observer = new ResizeObserver(() => {
        measure();
        draw();
    });
    observer.observe(container);
    measure();
    draw();
    autoplay?.play();
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Internal
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    function resolveLayout() {
        if (typeof layoutOption === 'function')
            return layoutOption;
        const shared = { spacing, axis, minScale, minOpacity, falloff };
        return layoutOption === LAYOUT.ARC
            ? createArcLayout({ ...shared, radius, bend, tilt })
            : createLineLayout(shared);
    }
    // A custom layout's spacing is its own business, so windowing falls back to
    // the preset step. Pass `spacing` alongside a custom layout to tune it.
    function measure() {
        const extent = axis === AXIS.HORIZONTAL ? container.clientWidth : container.clientHeight;
        const step = spacing ?? DEFAULT_SPACING;
        visibleRadius = Math.ceil(extent / 2 / step) + overscan;
    }
    function draw() {
        renderer.update({
            slots: visibleSlots({
                offset: motion.offset,
                count,
                radius: visibleRadius,
                loop,
            }),
            layout,
            centeredKey: Math.round(motion.offset),
            selectedIndex,
        });
        syncActive();
        emit('move', { offset: motion.offset });
    }
    function syncActive() {
        if (count === 0)
            return;
        const next = activeIndexAt(motion.offset, count);
        if (next === activeIndex)
            return;
        activeIndex = next;
        emit('change', { index: next, item: items[next] });
    }
    function settle() {
        container.classList.remove(MOVING_CLASS);
        release('motion');
        if (count === 0)
            return;
        emit('settle', { index: activeIndex, item: items[activeIndex] });
        if (selectMode === SELECT_MODE.AUTO)
            choose(activeIndex);
    }
    function choose(index) {
        if (count === 0 || index === selectedIndex)
            return;
        selectedIndex = index;
        draw();
        emit('select', { index, item: items[index] });
    }
    // Steps from the commanded target, not the centered item, so repeated taps
    // stack up instead of fighting a move still in flight.
    function nudge(by) {
        moveTo(bounded(Math.round(target) + by), stiffness);
    }
    function moveTo(nextTarget, nextStiffness) {
        if (count === 0)
            return;
        // Every move holds autoplay and every settle releases it, so the dwell is
        // measured from where the track came to rest.
        hold('motion');
        if (nextStiffness !== coastStiffness)
            coasting = false;
        target = nextTarget;
        springStiffness = nextStiffness;
        container.classList.add(MOVING_CLASS);
        ticker.start();
    }
    function hold(reason) {
        holds.add(reason);
        autoplay?.pause();
    }
    function release(reason) {
        holds.delete(reason);
        if (holds.size === 0)
            autoplay?.play();
    }
    // A clamped track has a last item and stays on it; only a wrapped one goes
    // round for ever.
    function advance() {
        const next = bounded(Math.round(target) + 1);
        if (next === Math.round(target))
            return;
        moveTo(next, stiffness);
    }
    function emit(event, payload) {
        for (const listener of listeners[event])
            listener(payload);
    }
    const constrain = (offset) => constrainOffset({ offset, count, loop });
    const bounded = (offset) => loop === LOOP_MODE.CLAMP ? clamp(offset, 0, count - 1) : offset;
    // A wrapped track has infinitely many offsets for one index; take whichever
    // is nearest, so stepping to a neighbor never unwinds the whole list.
    function offsetFor(wanted) {
        if (loop === LOOP_MODE.CLAMP)
            return clamp(wanted, 0, count - 1);
        return Math.round((motion.offset - wanted) / count) * count + wanted;
    }
    function goTo(wanted, animate) {
        if (animate) {
            moveTo(offsetFor(wanted), stiffness);
            return;
        }
        ticker.stop();
        coasting = false;
        target = offsetFor(wanted);
        motion = { offset: target, velocity: 0 };
        draw();
        settle();
    }
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    //  Public API
    // –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    return {
        getActiveIndex: () => activeIndex,
        getActiveItem: () => items[activeIndex],
        getSelectedIndex: () => selectedIndex,
        getSelectedItem: () => items[selectedIndex],
        getSlots: () => renderer.mounted(),
        getCount: () => count,
        select: (index, { animate = true } = {}) => {
            if (count === 0)
                return;
            const wanted = wrapIndex(index, count);
            // Chosen now rather than on arrival, so a bound value is true the moment
            // it is set and the track is what catches up.
            goTo(wanted, animate);
            choose(wanted);
        },
        // Driving from outside stops any motion of the track's own, and holds
        // autoplay until `play()` says otherwise.
        seek: (offset) => {
            ticker.stop();
            coasting = false;
            hold('seek');
            motion = { offset: constrain(offset), velocity: 0 };
            target = motion.offset;
            // A scrub is a move like any other, so the slots stay promoted for as
            // long as it lasts rather than dropping between two calls.
            container.classList.add(MOVING_CLASS);
            if (seekTimer)
                clearTimeout(seekTimer);
            seekTimer = setTimeout(() => {
                seekTimer = null;
                container.classList.remove(MOVING_CLASS);
            }, SEEK_IDLE_MS);
            draw();
        },
        setInteractive,
        next: () => nudge(1),
        previous: () => nudge(-1),
        scrollTo: (wanted, { animate = true } = {}) => {
            if (count === 0)
                return;
            goTo(wanted, animate);
        },
        update: (nextItems) => {
            items = nextItems;
            count = items.length;
            // Kept as near the old position as the new length allows.
            const wanted = count === 0 ? 0 : clamp(activeIndex, 0, count - 1);
            ticker.stop();
            coasting = false;
            motion = { offset: wanted, velocity: 0 };
            target = wanted;
            activeIndex = activeIndexAt(wanted, count);
            selectedIndex = activeIndex;
            renderer.refresh();
            measure();
            draw();
        },
        // An explicit play means play, whatever was holding it.
        play: () => {
            holds.clear();
            autoplay?.play();
        },
        pause: () => hold('manual'),
        on: (event, listener, options) => {
            const registered = listeners[event];
            registered.add(listener);
            if (options?.immediate && count > 0)
                listener(snapshots[event]());
            return () => {
                registered.delete(listener);
            };
        },
        destroy: () => {
            ticker.stop();
            autoplay?.pause();
            if (seekTimer)
                clearTimeout(seekTimer);
            container.removeEventListener('pointerenter', onPointerEnter);
            container.removeEventListener('pointerleave', onPointerLeave);
            document.removeEventListener('visibilitychange', onVisibility);
            input?.destroy();
            observer.disconnect();
            renderer.destroy();
            listeners.change.clear();
            listeners.settle.clear();
            listeners.move.clear();
            track.remove();
            container.classList.remove(CONTAINER_CLASS, MOVING_CLASS, INTERACTIVE_CLASS);
            container.style.removeProperty('mask-image');
            container.removeAttribute('role');
            container.removeAttribute('aria-orientation');
            container.removeAttribute('aria-activedescendant');
            if (ownsFocus)
                container.removeAttribute('tabindex');
        },
    };
};
