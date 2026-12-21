import type { ReactNode } from 'react';
import styles from './Badge.module.css';

/** Clear vinyl holder: slot + two holes at the top, diagonal gloss over the card. */
export default function Sleeve({ children }: { children: ReactNode }) {
  return (
    <div className={styles.sleeve}>
      <div className={styles.slotRow} aria-hidden="true">
        <span className={styles.hole} />
        <span className={styles.slot} />
        <span className={styles.hole} />
      </div>
      <div className={styles.gloss} aria-hidden="true" />
      {children}
    </div>
  );
}
