// Shared between the language switch and animations that should not replay
// just because the page was swapped for its translation.
export const langSwitch: { at: number; done: (() => void) | null } = { at: -Infinity, done: null };
export const justSwitchedLang = () => typeof performance !== "undefined" && performance.now() - langSwitch.at < 10000;
