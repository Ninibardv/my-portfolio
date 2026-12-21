import type Lenis from 'lenis';

/** The page's Lenis instance (null with reduced motion), shared with overlays that pause scrolling. */
let current: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  current = lenis;
};

export const getLenis = () => current;

/** Smooth-scroll to an element, falling back to native scrolling. */
export function scrollToElement(el: HTMLElement) {
  if (current) current.scrollTo(el, { offset: -24 });
  else el.scrollIntoView();
}
