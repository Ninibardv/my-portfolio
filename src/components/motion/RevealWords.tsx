import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { revealWord } from '../../motion/reveal';
import styles from './RevealWords.module.css';

/**
 * Splits a phrase into words that each rise out of their own clip box.
 * `after` is glued to the last word (e.g. a full stop outside the <em>).
 */
export function RevealWords({
  text,
  em,
  wrap,
  after = '',
}: {
  text: string;
  em?: boolean;
  /** Custom wrapper per word, e.g. a styled accent span. */
  wrap?: (word: string) => ReactNode;
  after?: string;
}) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <Fragment key={w + i}>
      {i > 0 && ' '}
      <span className={styles.mask}>
        <motion.span variants={revealWord} className={styles.word}>
          {wrap ? wrap(w) : em ? <em>{w}</em> : w}
          {i === words.length - 1 && after}
        </motion.span>
      </span>
    </Fragment>
  ));
}
