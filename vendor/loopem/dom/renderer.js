// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Tunables
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
const SLOT_CLASS = 'loopem-slot';
// Changes below these are invisible, but would still differ as strings and cost
// a style write every frame.
const POSITION_STEPS = 100;
const UNIT_STEPS = 1000;
// Depth is mapped onto a positive band. A negative z-index would let a slot
// paint behind the consumer's own background.
const Z_BASE = 1000;
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Factory
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const createRenderer = ({ track, renderSlot, activeId, onMountedChange, }) => {
    const live = new Map();
    const idle = [];
    let interactive = true;
    // Recycling is only safe when the contents are ours to clear. A host unmounts
    // its own children on its own schedule, so reusing an element would wipe its
    // work and alias one node to two slots.
    const pooled = Boolean(renderSlot);
    const acquire = () => {
        const recycled = pooled ? idle.pop() : undefined;
        if (recycled)
            return recycled;
        const element = document.createElement('div');
        element.className = SLOT_CLASS;
        return {
            element,
            index: -1,
            transform: '',
            opacity: '',
            zIndex: '',
            centered: false,
            selected: false,
        };
    };
    const release = (view) => {
        markCentered(view, false);
        markSelected(view, false);
        view.element.remove();
        if (!pooled)
            return;
        view.element.replaceChildren();
        idle.push(view);
    };
    const bind = (view, slot) => {
        view.index = slot.index;
        view.element.dataset.loopemKey = String(slot.key);
        if (interactive) {
            view.element.setAttribute('role', 'option');
            // Every option states its own selectedness, not only the chosen one.
            view.element.setAttribute('aria-selected', String(view.selected));
        }
        if (renderSlot)
            view.element.replaceChildren(renderSlot(slot.index));
        track.appendChild(view.element);
    };
    const markCentered = (view, centered) => {
        if (centered === view.centered)
            return;
        view.centered = centered;
        if (centered) {
            view.element.id = activeId;
            view.element.dataset.loopemCentered = '';
        }
        else {
            view.element.removeAttribute('id');
            delete view.element.dataset.loopemCentered;
        }
    };
    // What was chosen. Marked by item index rather than slot key, so a short
    // wrapped list shows every copy of it as selected.
    const markSelected = (view, selected) => {
        if (selected === view.selected)
            return;
        view.selected = selected;
        if (interactive) {
            view.element.setAttribute('aria-selected', String(selected));
        }
    };
    const place = (view, slot, layout) => {
        const placement = layout(slot.d);
        const transform = toTransform(placement);
        if (transform !== view.transform) {
            view.element.style.transform = transform;
            view.transform = transform;
        }
        // Only the fade is written inline, and the stylesheet prefers
        // `--loopem-opacity` over it, so a host can hold a slot out of the fade
        // with an ordinary rule.
        const opacity = String(round(placement.opacity, UNIT_STEPS));
        if (opacity !== view.opacity) {
            view.element.style.setProperty('--loopem-fade', opacity);
            view.opacity = opacity;
        }
        const zIndex = String(Math.max(0, Math.round(Z_BASE + placement.z)));
        if (zIndex !== view.zIndex) {
            view.element.style.zIndex = zIndex;
            view.zIndex = zIndex;
        }
    };
    return {
        setInteractive: (next) => {
            if (next === interactive)
                return;
            interactive = next;
            for (const view of live.values()) {
                if (next) {
                    view.element.setAttribute('role', 'option');
                    view.element.setAttribute('aria-selected', String(view.selected));
                    continue;
                }
                view.element.removeAttribute('role');
                view.element.removeAttribute('aria-selected');
            }
        },
        update: ({ slots, layout, centeredKey, selectedIndex }) => {
            let changed = false;
            for (const slot of slots) {
                let view = live.get(slot.key);
                if (!view) {
                    view = acquire();
                    bind(view, slot);
                    live.set(slot.key, view);
                    changed = true;
                }
                place(view, slot, layout);
                markCentered(view, slot.key === centeredKey);
                markSelected(view, slot.index === selectedIndex);
            }
            if (live.size !== slots.length) {
                const first = slots[0]?.key ?? 0;
                const last = slots[slots.length - 1]?.key ?? -1;
                for (const [key, view] of live) {
                    if (key < first || key > last) {
                        release(view);
                        live.delete(key);
                        changed = true;
                    }
                }
            }
            if (changed)
                onMountedChange?.();
        },
        mounted: () => [...live].map(([key, view]) => ({
            key,
            index: view.index,
            element: view.element,
        })),
        refresh: () => {
            for (const view of live.values())
                release(view);
            live.clear();
        },
        destroy: () => {
            for (const view of live.values())
                view.element.remove();
            live.clear();
            idle.length = 0;
        },
    };
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Helpers
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Read right to left: center the item on the origin, size and turn it about
// that center, then carry it out to where the layout put it.
const toTransform = (placement) => {
    const x = round(placement.x, POSITION_STEPS);
    const y = round(placement.y, POSITION_STEPS);
    const z = round(placement.z, POSITION_STEPS);
    const rotate = round(placement.rotate, UNIT_STEPS);
    const rotateX = round(placement.rotateX ?? 0, UNIT_STEPS);
    const rotateY = round(placement.rotateY ?? 0, UNIT_STEPS);
    const scale = round(placement.scale, UNIT_STEPS);
    return `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(${rotate}deg) scale(${scale}) translate(-50%, -50%)`;
};
const round = (value, steps) => Math.round(value * steps) / steps;
