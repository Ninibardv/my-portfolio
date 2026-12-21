import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { ContactTab } from '../../content/contact';
import { easeIn, easeOut } from '../../motion/springs';
import s from './contact.module.css';

/** Pull past this many px and the tab tears off. */
const TEAR_AT = 80;

/**
 * One vertical tab of the flyer. Click it, or pull it down past the
 * threshold, and it tears off: rotate → 24deg, drop (40px, 280px), fade.
 */
export default function TearTab({
  tab,
  disabled,
  onTear,
  onTorn,
}: {
  tab: ContactTab;
  disabled: boolean;
  onTear: () => void;
  onTorn: () => void;
}) {
  const reduce = useReducedMotion();
  const [tearing, setTearing] = useState(false);
  const dragged = useRef(false);

  const tear = () => {
    if (disabled || tearing) return;
    setTearing(true);
    onTear();
    if (reduce) onTorn();
  };

  return (
    <motion.button
      type="button"
      className={s.tearTab}
      onClick={() => {
        // A pull that didn't reach the threshold shouldn't count as a click.
        if (dragged.current) return;
        tear();
      }}
      drag={tearing || reduce ? false : 'y'}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      dragSnapToOrigin
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={(_, info) => {
        if (info.offset.y > TEAR_AT) tear();
        // Let the click that follows pointer-up see the flag, then clear it.
        setTimeout(() => {
          dragged.current = false;
        }, 0);
      }}
      initial={false}
      whileHover={tearing ? undefined : { rotate: 3, y: 4 }}
      animate={
        tearing
          ? { rotate: [3, 10, 24], y: [4, 10, 280], x: [0, 0, 40], opacity: [1, 1, 0] }
          : { rotate: 0, y: 0, x: 0, opacity: 1 }
      }
      transition={
        tearing
          ? { duration: 0.7, ease: easeIn, times: [0, 0.3, 1] }
          : { duration: 0.5, ease: easeOut }
      }
      onAnimationComplete={() => {
        if (tearing) onTorn();
      }}
    >
      <span className={s.tabValue}>{tab.value}</span>
      <span className={s.tabKind}>{tab.kind}</span>
      {/* Name = the visible text + what the tap does. */}
      <span className="visually-hidden"> — {tab.action === 'copy' ? 'copy' : 'open'}</span>
    </motion.button>
  );
}
