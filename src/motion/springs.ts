// Shared motion values from docs/HANDOFF.md §3–4.

/** CSS --ease-out as a Motion cubic-bezier. Everything that settles. */
export const easeOut = [0.22, 1, 0.36, 1] as const;
/** CSS --ease-in. Tear-off falling. */
export const easeIn = [0.5, 0, 0.75, 0] as const;

/** Folder stack hover expand. */
export const folderSpring = { type: 'spring', stiffness: 200, damping: 28 } as const;
