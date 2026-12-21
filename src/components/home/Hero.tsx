import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { hero, site } from '../../content/site';
import { revealStagger, revealUp } from '../../motion/reveal';
import { RevealWords } from '../motion/RevealWords';
import Badge from './Badge/Badge';
import styles from './Hero.module.css';

/**
 * Scroll-out: each line lifts at its own rate (the top one fastest) and fades,
 * so the copy peels apart as the folders slide up. Lines only ever move up and
 * apart, so they never cover each other or the badge below on phones.
 */
function usePeel(progress: MotionValue<number>, distance: number, reduce: boolean | null) {
  const y = useTransform(progress, [0, 1], [0, -distance]);
  const opacity = useTransform(progress, [0.15, 0.75], [1, 0]);
  return reduce ? undefined : { y, opacity };
}

export default function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });

  const intro = usePeel(scrollYProgress, 160, reduce);
  const title = usePeel(scrollYProgress, 120, reduce);
  const body = usePeel(scrollYProgress, 80, reduce);
  const ctas = usePeel(scrollYProgress, 40, reduce);

  return (
    <section ref={section} className={styles.hero}>
      {/* Entrance: lines arrive in order, the headline word by word. The outer
          elements carry the scroll-out peel, the inner ones the entrance. */}
      <motion.div className={styles.copy} variants={revealStagger(0.14, 0.1)} initial="hidden" animate="shown">
        <motion.p className={styles.intro} style={intro}>
          <motion.span className={styles.line} variants={revealUp}>{hero.intro}</motion.span>
        </motion.p>
        <motion.h1
          className={styles.title}
          style={title}
          variants={revealStagger(0.07)}
          aria-label={`${hero.titleBefore} ${hero.titleAccent} ${hero.titleAfter}`}
        >
          <RevealWords text={hero.titleBefore} />
          <br />
          <RevealWords text={hero.titleAccent} wrap={(w) => <span className={styles.accent}>{w}</span>} />{' '}
          <RevealWords text={hero.titleAfter} />
        </motion.h1>
        <motion.p className={styles.body} style={body}>
          <motion.span className={styles.line} variants={revealUp}>{hero.body}</motion.span>
        </motion.p>
        <motion.div style={ctas}>
          <motion.div className={styles.ctas} variants={revealUp}>
            <a href="#work" className={`${styles.btn} ${styles.btnSolid}`}>{hero.primaryCta}</a>
            <a href={site.cvPdf} download className={`${styles.btn} ${styles.btnOutline}`}>
              {hero.secondaryCta}
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
      <Badge />
    </section>
  );
}
