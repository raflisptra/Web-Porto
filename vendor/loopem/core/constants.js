// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Layout
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// The built-in curves. A custom layout is any function of the same shape.
export const LAYOUT = {
    LINE: 'line',
    ARC: 'arc',
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Orientation
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const AXIS = {
    HORIZONTAL: 'horizontal',
    VERTICAL: 'vertical',
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Behavior at the ends
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
export const LOOP_MODE = {
    WRAP: 'wrap',
    CLAMP: 'clamp',
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Selection
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Whether coming to rest on an item counts as choosing it. Centring is where
// you are, selection is what you picked, and only `auto` ties the two together.
export const SELECT_MODE = {
    AUTO: 'auto',
    MANUAL: 'manual',
};
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
//  Curvature
// –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
// Which way a curved track bends away from its centered item. `DOWN`/`UP` and
// `RIGHT`/`LEFT` are the same two sides, named for the axis they read on.
export const BEND = {
    DOWN: 'down',
    UP: 'up',
    RIGHT: 'right',
    LEFT: 'left',
};
