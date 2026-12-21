import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { getLenis, scrollToElement, setLenis } from './smoothScroll';
import { easeOut } from '../motion/springs';

/** Lenis smooth scroll, off when the visitor asks for reduced motion. */
function useSmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, anchors: true });
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduce]);
}

/** Jump (no glide) and stop any Lenis momentum carried over from the last page. */
function jumpTo(y: number) {
  const lenis = getLenis();
  if (lenis) {
    // Lenis caches the page height; re-measure so the old page's limit doesn't clamp y.
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  }
  else window.scrollTo(0, y);
}

const STORE = 'scroll-positions';
const positions: Record<string, number> = (() => {
  // Storage can be blocked or hold junk; a lost scroll position is fine, a blank app isn't.
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? '{}') ?? {};
  } catch {
    return {};
  }
})();

/**
 * New page → top. Back/forward → where you were on that page.
 * Replaces react-router's <ScrollRestoration />, which Lenis's own scroll
 * state overrides when a link is clicked mid-scroll.
 */
function useScrollMemory() {
  const location = useLocation();
  const navType = useNavigationType();
  // The entry scroll positions are saved against. Switched in the layout
  // effect, before the jump, so the jump's own scroll event can't overwrite
  // the page we just left.
  const current = useRef(location.key);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const save = () => {
      positions[current.current] = window.scrollY;
    };
    const persist = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(positions));
      } catch {
        // Storage full or blocked: positions just won't survive a reload.
      }
    };
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', persist);
    return () => {
      window.removeEventListener('scroll', save);
      window.removeEventListener('pagehide', persist);
    };
  }, []);

  // After the new page has rendered, before paint.
  useLayoutEffect(() => {
    current.current = location.key;
    const id = decodeURIComponent(location.hash.slice(1));
    if (navType === 'POP') {
      jumpTo(positions[location.key] ?? 0);
    } else if (id) {
      // e.g. "/#work" from the menu: glide to it from the top.
      jumpTo(0);
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) scrollToElement(target);
      });
      return () => cancelAnimationFrame(frame);
    } else {
      jumpTo(0);
    }
  }, [location.key, location.hash, navType]);
}

// The first page of a visit has its own entrance (hero, badge); only pages
// reached by navigating in the app fade in.
let firstPage = true;

export default function Layout() {
  useSmoothScroll();
  useScrollMemory();
  const { pathname } = useLocation();
  const initial = firstPage ? false : { opacity: 0, y: 18 };

  useEffect(() => {
    firstPage = false;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Keyed by path so each page fades and rises in gently. Portaled
          fixed elements (menu, toast) are outside this transform. */}
      <motion.div
        key={pathname}
        initial={initial}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut }}
      >
        <Outlet />
      </motion.div>
    </MotionConfig>
  );
}
