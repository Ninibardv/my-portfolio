import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { teaser } from '../../content/home';
import { easeOut } from '../../motion/springs';
import { revealStagger } from '../../motion/reveal';
import { RevealWords } from '../motion/RevealWords';
import styles from './ContactTeaser.module.css';

const envelope: Variants = {
  hidden: { opacity: 0, y: 140, rotate: -9, scale: 0.9 },
  rest: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 90, damping: 14, opacity: { duration: 0.3 }, delayChildren: 0.35 },
  },
  lift: {},
};

const note: Variants = {
  hidden: { y: 90, rotate: 0 },
  rest: { y: 0, rotate: -3, transition: { type: 'spring', stiffness: 120, damping: 14 } },
  lift: { y: -14, rotate: -4, transition: { duration: 0.6, ease: easeOut } },
};

/**
 * "and that's a wrap." + pink envelope with a note card sticking out.
 * Scrolling in: the heading rises word by word, the envelope flies in and
 * lands, then the note slides up out of it.
 */
export default function ContactTeaser() {
  return (
    <section id="contact" className={styles.section}>
      <motion.h2
        className={styles.title}
        variants={revealStagger(0.08)}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        aria-label={`${teaser.title} ${teaser.titleAccent}`}
      >
        <RevealWords text={teaser.title} />
        <br />
        <RevealWords text={teaser.titleAccent} em />
      </motion.h2>

      <motion.div
        className={styles.envelope}
        variants={envelope}
        initial="hidden"
        whileInView="rest"
        whileHover="lift"
        viewport={{ once: true, amount: 0.4 }}
      >
        <div className={styles.back} aria-hidden="true" />
        <motion.div
          className={styles.note}
          variants={note}
        >
          {teaser.note}
          <br />
          <Link to="/contact" className={styles.link}>{teaser.link}</Link>
        </motion.div>
        <div className={styles.front} aria-hidden="true" />
        <svg viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true" className={styles.folds}>
          <path d="M0 0 L200 82.5 L400 0" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="1.5" />
          <path d="M0 2.5 L200 85 L400 2.5" fill="none" stroke="rgba(120,40,70,.22)" strokeWidth="1.5" />
          <path d="M0 150 L170 70 M400 150 L230 70" fill="none" stroke="rgba(120,40,70,.12)" strokeWidth="1.2" />
        </svg>
      </motion.div>
    </section>
  );
}
