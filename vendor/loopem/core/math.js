export const clamp = (value, min, max) => {
    if (value < min)
        return min;
    if (value > max)
        return max;
    return value;
};
// Always lands in [0, count), positive zero included: `-3 % 3` is `-0`, so the
// sign has to be normalized rather than tested.
export const wrapIndex = (index, count) => {
    if (count <= 0)
        return 0;
    return ((index % count) + count) % count;
};
