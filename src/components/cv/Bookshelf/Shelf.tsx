import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import type { Variants } from 'motion/react';
import { easeOut } from '../../../motion/springs';
import { revealStagger, revealUp } from '../../../motion/reveal';
import { RevealWords } from '../../motion/RevealWords';
import { BELOW_MD, BELOW_SM, useMediaQuery } from '../../../hooks/useMediaQuery';
import { scrollToElement } from '../../../app/smoothScroll';
import { shelf } from '../../../content/cv';
import type { ShelfItem, Skill, SpineLook } from '../../../content/cv';
import BookSpine from './BookSpine';
import BookDetail from './BookDetail';
import s from './Bookshelf.module.css';

type Book = Skill & { look: SpineLook };
const isBook = (i: ShelfItem): i is Book => !('spacer' in i);
const books = shelf.filter(isBook);

// The folder slides up; inside, the heading rises and the detail card is set down.
const folder: Variants = {
  hidden: { opacity: 0, y: 48 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, staggerChildren: 0.12, delayChildren: 0.15 } },
};

// Books drop onto the pile one at a time, bottom first; then the two leaning
// books tip over against the stack.
const BOOK_STEP = 0.08;
const BOOKS_START = 0.35;

/** Blue "02 — SKILLS" folder: notebook card on the left, the shelf of skills on the right. */
export default function Bookshelf() {
  const [sel, setSel] = useState(books[0].n);
  const current = books.find((b) => b.n === sel) ?? books[0];
  const stacked = useMediaQuery(BELOW_MD);
  const phone = useMediaQuery(BELOW_SM);
  const pile = useRef<HTMLDivElement>(null);
  const shown = useInView(pile, { once: true, amount: 0.25 });
  const last = shelf.length - 1;
  const dropDelay = (i: number) => BOOKS_START + (last - i) * BOOK_STEP;
  const tipDelay = BOOKS_START + shelf.length * BOOK_STEP;

  const pick = (n: number) => {
    setSel(n);
    // Stacked layout: the card sits under the shelf — bring it into view if it isn't.
    if (!stacked) return;
    const card = document.getElementById('skill-detail');
    if (!card) return;
    const r = card.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) scrollToElement(card);
  };

  return (
    <>
      <motion.div
        className={s.tabRow}
        variants={revealUp}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className={s.tab}>02 — SKILLS</div>
      </motion.div>
      <motion.section
        className={s.panel}
        aria-labelledby="skills-title"
        variants={folder}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className={s.left}>
          <motion.div className={s.intro} variants={revealStagger(0.1)}>
            <motion.span className={s.lbl} variants={revealUp}>Bookshelf</motion.span>
            <motion.h2
              id="skills-title"
              className={s.heading}
              variants={revealStagger(0.08)}
              aria-label="My skill shelf."
            >
              <RevealWords text="My skill" em />
              <br />
              <span className={s.display}>
                <RevealWords text="shelf." />
              </span>
            </motion.h2>
            <motion.p className={s.hint} variants={revealUp}>Pull a book off the shelf to read what's inside.</motion.p>
          </motion.div>
          <BookDetail skill={current} />
        </div>

        <div className={s.shelfCol}>
          {[s.leanPink, s.leanBeige].map((c, i) => (
            <motion.div
              key={c}
              aria-hidden="true"
              className={`${s.lean} ${c}`}
              initial={false}
              animate={shown ? { rotate: 0, opacity: 1 } : { rotate: 14, opacity: 0 }}
              transition={{
                rotate: { type: 'spring', stiffness: 120, damping: 9, delay: tipDelay + i * 0.12 },
                opacity: { duration: 0.2, delay: tipDelay + i * 0.12 },
              }}
            />
          ))}
          <div ref={pile} className={s.books} role="group" aria-label="Skills">
            {shelf.map((item, i) =>
              isBook(item) ? (
                <BookSpine
                  key={item.n}
                  skill={item}
                  selected={item.n === sel}
                  onPick={() => pick(item.n)}
                  pull={phone ? 16 : 36}
                  shown={shown}
                  delay={dropDelay(i)}
                />
              ) : (
                <motion.div
                  key={`sheet-${i}`}
                  aria-hidden="true"
                  className={s.sheet}
                  initial={false}
                  animate={shown ? { y: 0, opacity: 1 } : { y: -56, opacity: 0 }}
                  transition={{
                    y: { type: 'spring', stiffness: 260, damping: 18, delay: dropDelay(i) },
                    opacity: { duration: 0.2, delay: dropDelay(i) },
                  }}
                  style={{
                    width: item.width,
                    marginLeft: item.offset,
                    backgroundImage: `linear-gradient(90deg, transparent 0 ${item.bandAt}, var(--pink) ${item.bandAt})`,
                  }}
                />
              ),
            )}
          </div>
          <div aria-hidden="true" className={s.plank} />
        </div>
      </motion.section>
    </>
  );
}
