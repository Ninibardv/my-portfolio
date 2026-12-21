import { useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent, ReactNode, RefObject } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import type { MotionValue, Variants } from 'motion/react';
import { about, folders, stackIntro } from '../../content/home';
import { site } from '../../content/site';
import { easeOut, folderSpring } from '../../motion/springs';
import { BELOW_MD, BELOW_SM, TOUCH, useMediaQuery } from '../../hooks/useMediaQuery';
import { revealStagger } from '../../motion/reveal';
import { RevealWords } from '../motion/RevealWords';
import Folder, { FolderShell } from './Folder';
import type { FolderState } from './Folder';
import styles from './FolderStack.module.css';

const hintIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut, delay: 0.35 } },
};

/** How much of each folder's tab row shows while they're still piled up. */
const PILE_PEEK = 34;

/**
 * Folders arrive as a closed pile, each one tucked almost under the one
 * before, slightly askew. Scrolling fans the pile open into the stack:
 * scrubbed by scroll, so it plays backwards too.
 */
function usePileSpread(stack: RefObject<HTMLDivElement | null>, count: number, enabled: boolean) {
  const [gaps, setGaps] = useState<number[]>([]);

  // Distance from each slot's top to the first slot's, minus the strip that stays visible.
  useLayoutEffect(() => {
    const el = stack.current;
    if (!el || !enabled) return;
    const measure = () => {
      const slots = [...el.children] as HTMLElement[];
      const first = slots[0]?.offsetTop ?? 0;
      setGaps(slots.map((s, i) => Math.max(0, s.offsetTop - first - i * PILE_PEEK)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [stack, count, enabled]);

  const { scrollYProgress } = useScroll({ target: stack, offset: ['start 0.95', 'start 0.2'] });
  const spread = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.6 });
  return { spread, gaps };
}

/** One folder's place in the pile. `spread` 0 = piled, 1 = laid out. */
function PileSlot({
  i,
  spread,
  gap,
  still,
  children,
  ...handlers
}: {
  i: number;
  spread: MotionValue<number>;
  gap: number;
  still: boolean;
  children: ReactNode;
  onMouseEnter?: () => void;
  onFocus?: () => void;
}) {
  const y = useTransform(spread, [0, 1], [-gap, 0]);
  const rotate = useTransform(spread, [0, 0.85, 1], [i % 2 ? 2.5 : -2, 0, 0]);
  const x = useTransform(spread, [0, 1], [i % 2 ? 10 : -8, 0]);
  return (
    <motion.div
      className={styles.slot}
      style={still ? { zIndex: i + 1 } : { zIndex: i + 1, y, rotate, x }}
      {...handlers}
    >
      {children}
    </motion.div>
  );
}

function stateFor(i: number, hovered: number | null): FolderState {
  if (hovered === null) return 'rest';
  if (i === hovered) return 'open';
  return i > hovered ? 'pushed' : 'rest';
}

/**
 * Four overlapping folders. Hovering (or focusing) one lifts it and pushes
 * every folder after it down so its contents show.
 *
 * Touch screens and windows under 900px work as an accordion instead
 * (HANDOFF §9): tap a folder to open it, tap it again to go in. The first
 * folder starts open so people see what's inside.
 */
export default function FolderStack() {
  const tapMode = useMediaQuery(`${TOUCH}, ${BELOW_MD}`);
  const small = useMediaQuery(BELOW_SM);
  const [hovered, setHovered] = useState<number | null>(null);
  const [opened, setOpened] = useState<number | null>(0);
  const active = tapMode ? opened : hovered;
  const reduce = useReducedMotion();
  const stackRef = useRef<HTMLDivElement>(null);
  const { spread, gaps } = usePileSpread(stackRef, folders.length + 1, !reduce);

  // Phones: shorter bodies, so a shorter push; motion distances ~40% smaller.
  const offset: Record<FolderState, number> = { rest: 0, open: small ? -6 : -10, pushed: small ? 130 : 160 };
  const lift = small ? 22 : 36;

  const tapToOpen = (i: number) => (e: React.MouseEvent) => {
    if (!tapMode || opened === i) return;
    e.preventDefault();
    setOpened(i);
  };

  const leaveOnBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(null);
  };

  const slot = (i: number, child: (state: FolderState) => ReactNode) => {
    const state = stateFor(i, active);
    return (
      <PileSlot
        key={i}
        i={i}
        spread={spread}
        gap={gaps[i] ?? 0}
        still={!!reduce}
        onMouseEnter={tapMode ? undefined : () => setHovered(i)}
        onFocus={tapMode ? undefined : () => setHovered(i)}
      >
        {/* Under reduced motion MotionConfig makes this jump instead of spring. */}
        <motion.div initial={false} animate={{ y: offset[state] }} transition={folderSpring}>
          {child(state)}
        </motion.div>
      </PileSlot>
    );
  };

  return (
    <section id="work" className={styles.section}>
      <motion.div
        className={styles.intro}
        variants={revealStagger()}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2 className={styles.heading} aria-label={`${stackIntro.title} ${stackIntro.titleAccent}.`}>
          <RevealWords text={stackIntro.title} /> <RevealWords text={stackIntro.titleAccent} em after="." />
        </h2>
        <motion.p className={styles.hint} variants={hintIn}>
          <span className={styles.hintPointer}>{stackIntro.hint}</span>
          <span className={styles.hintTouch}>{stackIntro.hintTouch}</span>
        </motion.p>
      </motion.div>

      <div
        ref={stackRef}
        className={styles.stack}
        onMouseLeave={() => setHovered(null)}
        onBlur={leaveOnBlur}
      >
        {folders.map((f, i) =>
          slot(i, (state) => <Folder folder={f} state={state} lift={lift} onClick={tapToOpen(i)} />),
        )}

        {slot(folders.length, () => (
          <div id="about">
            <FolderShell tab={about.tab} tabAt={about.tabAt} dark sheets="right" bodyClassName={styles.aboutBody}>
              <div className={styles.story}>
                <div className={styles.storyTitle}>
                  {about.headline} <em>{about.headlineAccent}</em>
                </div>
                <p className={styles.storyBody}>{about.story}</p>
              </div>
              <div id="cv" className={styles.file}>
                <div className={styles.fileHead}>
                  <span>{about.file.number}</span>
                  <span>{about.file.kind}</span>
                </div>
                <dl className={styles.fileRows}>
                  {about.file.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        {k}
                        <span aria-hidden="true"> {'.'.repeat(Math.max(2, 18 - k.length))}</span>
                      </dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className={styles.fileCtas}>
                  <Link to="/cv" className={`${styles.fileBtn} ${styles.fileBtnDark}`}>Open full CV →</Link>
                  <a href={site.cvPdf} download className={`${styles.fileBtn} ${styles.fileBtnPink}`}>Download PDF</a>
                </div>
              </div>
            </FolderShell>
          </div>
        ))}
      </div>
    </section>
  );
}
