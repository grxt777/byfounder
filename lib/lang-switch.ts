// Shared between the language switch and animations that should not replay
// just because the page was swapped for its translation.
export const langSwitch = { active: false, at: -Infinity };
export const justSwitchedLang = () => performance.now() - langSwitch.at < 4500;
