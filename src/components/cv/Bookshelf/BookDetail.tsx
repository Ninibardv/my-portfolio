import { AnimatePresence, motion } from 'motion/react';
import type { Skill } from '../../../content/cv';
import { easeOut } from '../../../motion/springs';
import { placeOnDesk } from '../../../motion/reveal';
import s from './Bookshelf.module.css';

/** Ruled notebook card showing the book that's been pulled off the shelf. */
export default function BookDetail({ skill }: { skill: Skill }) {
  return (
    // Set down on the panel as the shelf scrolls in (variants from Shelf).
    <motion.div id="skill-detail" className={s.detail} aria-live="polite" variants={placeOnDesk} custom={1}>
      <div aria-hidden="true" className={s.detailTape} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={skill.n}
          className={s.detailBody}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: easeOut }}
        >
          <div className={s.detailHead}>
            <span className={s.group}>{skill.group}</span>
            <span className={s.vol}>VOL. {skill.n}</span>
          </div>
          <h3 className={s.detailTitle}>{skill.title}</h3>
          <p className={s.detailText}>{skill.description}</p>
          <div className={s.detailTags}>
            {skill.tags.map((t) => (
              <span key={t} className={s.detailTag}>{t}</span>
            ))}
          </div>
          <span className={s.years}>{skill.years}</span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
