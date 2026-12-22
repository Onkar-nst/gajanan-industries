/** Shared easing curves and timings, so every animation feels like one system. */
export const ease = {
    /** easeOutQuart — the theme's default entrance curve */
    outQuart: [0.25, 1, 0.5, 1],
    /** Text line / letter reveals */
    reveal: [0.2, 0.75, 0.25, 1],
    /** Off-canvas menu and page shift */
    material: [0.52, 0.01, 0.16, 1],
};

export const duration = {
    entrance: 1.4,
    reveal: 1.1,
    menu: 0.8,
};

/** How much of an element must be visible before its entrance plays. */
export const viewportOnce = { once: true, amount: 0.25 };
