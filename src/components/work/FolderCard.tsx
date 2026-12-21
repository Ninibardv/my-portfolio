import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import type { Project } from '../../content/projects';
import { Placeholder } from '../paper';
import { projectTabId } from '../../motion/layoutIds';
import { TOUCH, useMediaQuery } from '../../hooks/useMediaQuery';
import styles from './FolderCard.module.css';

const MotionLink = motion.create(Link);

const settle = { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } as const;

// Peeks rise out of the folder; the front pocket dips a little.
// On touch there is no hover, so the peeks sit a little raised from the start.
const peek = (rotate: number): Variants => ({
  rest: { y: 0, rotate, transition: settle },
  raised: { y: -14, rotate, transition: settle },
  open: { y: -26, rotate, transition: settle },
});
const pocket: Variants = {
  rest: { y: 0, transition: settle },
  raised: { y: 3, transition: settle },
  open: { y: 6, transition: settle },
};

export default function FolderCard({ project }: { project: Project }) {
  const [back, front] = project.colors;
  const touch = useMediaQuery(TOUCH);
  const resting = touch ? 'raised' : 'rest';

  return (
    <MotionLink
      to={`/work/${project.category}/${project.slug}`}
      className={styles.card}
      initial={resting}
      animate={resting}
      whileHover="open"
      whileFocus="open"
    >
      <div className={styles.folder}>
        <div className={styles.back} style={{ backgroundColor: back }} />
        <div aria-hidden="true" className={styles.sheetBack} />
        <div aria-hidden="true" className={styles.sheetFront} />
        <motion.div layoutId={projectTabId(project.slug)} className={styles.tab} style={{ backgroundColor: back }} />

        <motion.div aria-hidden="true" className={styles.photo} variants={peek(-7)}>
          <Placeholder width="100%" height="100%" />
        </motion.div>
        <motion.div aria-hidden="true" className={styles.phone} variants={peek(5)}>
          <Placeholder width="100%" height="100%" className={styles.phoneScreen} />
        </motion.div>
        <motion.div aria-hidden="true" className={styles.sticky} variants={peek(-3)}>
          {project.note}
        </motion.div>

        <motion.div className={styles.front} style={{ backgroundColor: front }} variants={pocket}>
          <div className={styles.frontMeta}>
            <span>{project.number}</span>
            <span>{project.meta}</span>
          </div>
          <div className={styles.name}>{project.title}</div>
        </motion.div>
      </div>

      <div className={styles.caption}>
        <span className={styles.tagline}>{project.tagline}</span>
        <span aria-hidden="true" className={styles.arrow}>→</span>
      </div>
    </MotionLink>
  );
}
