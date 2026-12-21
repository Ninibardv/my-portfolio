import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { site } from '../../content/site';
import { getLenis, scrollToElement } from '../../app/smoothScroll';
import { easeOut } from '../../motion/springs';
import styles from './MobileMenu.module.css';

const links = [
  { label: 'Work', to: '/work/product-design', homeHash: 'work', color: 'var(--beige)' },
  { label: 'About & CV', to: '/cv', color: 'var(--pink-soft)' },
  { label: "Let's talk", to: '/contact', color: 'var(--pink)' },
];

/** < 900px: menu button + full-screen paper sheet with the three links as folder tabs. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const onHome = pathname === '/';

  // While open: pause scrolling, close on Esc, keep Tab inside the sheet.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    sheet.current?.querySelector<HTMLElement>('a, button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab' || !sheet.current) return;
      const items = [...sheet.current.querySelectorAll<HTMLElement>('a, button')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    const btn = button.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      root.style.overflow = prevOverflow;
      lenis?.start();
      btn?.focus();
    };
  }, [open]);

  const onLink = (homeHash?: string) => (e: React.MouseEvent) => {
    // On home, "Work" glides down to the folders instead of leaving the page.
    if (onHome && homeHash) {
      e.preventDefault();
      setOpen(false);
      requestAnimationFrame(() => {
        const target = document.getElementById(homeHash);
        if (target) scrollToElement(target);
      });
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="menu-sheet"
        onClick={() => setOpen(true)}
      >
        <span className="visually-hidden">Menu</span>
        <span aria-hidden="true" className={styles.burger} />
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="sheet"
              ref={sheet}
              id="menu-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className={styles.sheet}
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.45, ease: easeOut }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.6, bottom: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.y < -60 || info.velocity.y < -400) setOpen(false);
              }}
            >
              <div className={styles.top}>
                <span className={styles.name}>{site.name}</span>
                <button type="button" className={styles.close} onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>

              <nav aria-label="Main" className={styles.links}>
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: easeOut, delay: 0.12 + i * 0.06 }}
                  >
                    <Link
                      to={onHome && l.homeHash ? `/#${l.homeHash}` : l.to}
                      onClick={onLink(l.homeHash)}
                      className={styles.folder}
                      style={{ '--folder': l.color, '--tab-at': `${i * 22}%` } as CSSProperties}
                      aria-current={pathname.startsWith(l.to.split('/').slice(0, 2).join('/')) ? 'page' : undefined}
                    >
                      {l.label}
                      <span aria-hidden="true" className={styles.arrow}>→</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className={styles.foot}>
                <span>{site.location}</span>
                <span>{site.status}</span>
              </div>
              <span aria-hidden="true" className={styles.grip} />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
