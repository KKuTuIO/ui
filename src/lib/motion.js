/**
 * Motion scale shared with `--kk-dur-*` / `--kk-ease` in tokens.css. Svelte transitions take numbers, so the same steps live here.
 * Under `prefers-reduced-motion: reduce` every duration is 0: the state still changes, it just does not travel.
 */
export const duration = { fast: 100, base: 160, slow: 260 };
export const ease = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** @param {keyof typeof duration} [step] */
export const ms = (step = 'base') => (reducedMotion() ? 0 : duration[step]);
