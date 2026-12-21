import { useSyncExternalStore } from 'react';

/** Live `matchMedia` result, e.g. useMediaQuery('(max-width: 760px)'). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Phone layout breakpoint shared by components (matches the CSS 760px queries). */
export const PHONE = '(max-width: 760px)';

/** HANDOFF §9 breakpoints: phone < 600, tablet portrait < 900, tablet landscape < 1200. */
export const BELOW_SM = '(max-width: 599px)';
export const BELOW_MD = '(max-width: 899px)';
export const BELOW_LG = '(max-width: 1199px)';
/** Touch device, whatever its width (iPad landscape included). */
export const TOUCH = '(hover: none) and (pointer: coarse)';
