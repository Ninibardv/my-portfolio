import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { placeOnDesk, revealStagger, revealUp, stampIn } from '../../../motion/reveal';
import { RevealWords } from '../../motion/RevealWords';
import { rightNow } from '../../../content/home';
import { BELOW_MD, useMediaQuery } from '../../../hooks/useMediaQuery';
import { Picture, Pushpin } from '../../paper';
import s from './RightNow.module.css';

/** The collage is drawn on a fixed 894 × 520 desk (its size at 1440px) and scaled to fit. */
const DESK_W = 894;
const DESK_H = 520;
/**
 * Under 900px the notebook goes full width and the other three objects sit
 * under it on a smaller 520 × 456 cluster, scaled the same way (up to 1.25×
 * on tablets).
 */
const CLUSTER_W = 520;
const CLUSTER_H = 456;

function useStageScale(width: number, max: number, enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(max, entry.contentRect.width / width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, max, enabled]);

  return { ref, scale };
}

function Notebook() {
  return (
    <motion.div className={`${s.obj} ${s.notebook}`} variants={placeOnDesk} custom={0}>
      <Pushpin className={s.notebookPin} />
      <div className={s.ruled}>
        <span className={s.accent}>learning —</span>
        <ul className={s.list}>
          {rightNow.learning.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className={s.spiral} />
      <div className={s.grid}>
        <span>
          <span className={s.accent}>building —</span>
          <br />
          {rightNow.building}
        </span>
        <svg
          viewBox="0 0 160 110"
          width="80%"
          aria-hidden="true"
          fill="none"
          stroke="var(--ink-soft)"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M8 8 C 60 5, 110 9, 152 7 C 154 40, 151 75, 153 102 C 100 104, 50 100, 7 103 C 5 70, 9 40, 8 8 Z" />
          <path d="M22 26 C 60 24, 90 27, 120 25" />
          <path d="M22 44 c 20 -2 40 2 60 0" />
          <path d="M22 70 C 50 68, 80 71, 110 69 C 111 78, 110 84, 111 90 C 80 92, 50 89, 21 91 Z" />
        </svg>
      </div>
    </motion.div>
  );
}

function Reading() {
  const { reading } = rightNow;
  return (
    <motion.figure className={`${s.obj} ${s.polaroid}`} variants={placeOnDesk} custom={1}>
      <span aria-hidden="true" className={s.polaroidTape} />
      <Picture src={reading.image} alt={reading.alt} width={230} height={134} className={s.polaroidImg} />
      <figcaption className={s.polaroidCaption}>reading: {reading.title}</figcaption>
    </motion.figure>
  );
}

function Record() {
  const { song, artist, side } = rightNow.playing;
  const label = `NOW PLAYING · ${song.toUpperCase()} · ${artist.toUpperCase()} ·`;
  return (
    <motion.div className={`${s.obj} ${s.record}`} variants={placeOnDesk} custom={2}>
      <div className={s.sleeve}>
        <span aria-hidden="true" className={s.sleeveTape} />
        <span className={s.nowPlaying}>NOW PLAYING</span>
        <span className={s.song}>
          {song}
          <br />
          <em>{artist}</em>
        </span>
        <span className={s.side}>{side}</span>
      </div>
      <div className={s.vinyl} aria-hidden="true">
        <div className={s.label}>
          <svg viewBox="0 0 92 92" width="92" height="92" className={s.labelText}>
            <defs>
              <path id="vinyl-label-path" d="M46 46 m -32 0 a 32 32 0 1 1 64 0 a 32 32 0 1 1 -64 0" />
            </defs>
            <text fontFamily="Space Mono, monospace" fontSize="7.5" letterSpacing="1.6" fill="var(--pink)">
              <textPath href="#vinyl-label-path">{label}</textPath>
            </text>
          </svg>
          <div className={s.hole} />
        </div>
      </div>
    </motion.div>
  );
}

/** Retro wired gamepad (generic) with its cable running onto the notebook. */
function Gamepad() {
  const { note, title } = rightNow.game;
  return (
    <motion.div className={`${s.obj} ${s.gamepad}`} variants={placeOnDesk} custom={3}>
      <div className={s.padInner}>
        <svg width="220" height="130" viewBox="0 0 220 130" aria-hidden="true" className={s.cable}>
          <path
            d="M40 112 C 34 70, 70 40, 110 52 C 150 64, 150 22, 186 26"
            fill="none"
            stroke="var(--ink-2)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <g transform="translate(186 26) rotate(-12)">
            <rect x="0" y="-8" width="14" height="16" rx="3" fill="var(--ink-2)" />
            <rect x="12" y="-6" width="18" height="12" rx="2" fill="#B7B3AC" stroke="#5E5A54" strokeWidth="1" />
            <rect x="16" y="-3" width="10" height="2" fill="#5E5A54" />
            <rect x="16" y="1" width="10" height="2" fill="#5E5A54" />
          </g>
        </svg>
        <div className={s.padBody} aria-hidden="true">
          <div className={s.dpad}>
            <span className={s.dpadV} />
            <span className={s.dpadH} />
            <span className={s.dpadDot} />
          </div>
          <div className={s.middle}>
            <div className={s.pills}>
              <span />
              <span />
            </div>
          </div>
          <div className={s.buttons}>
            <span className={s.btnPink} />
            <span className={s.btnInk} />
          </div>
        </div>
        <div className={s.padLabel}>
          <span aria-hidden="true" className={s.padTape} />
          <span className={s.padNote}>{note}</span>
          <span className={s.padTitle}>{title}</span>
        </div>
      </div>
    </motion.div>
  );
}

/** Home: what's on my desk right now — notebook, book, record, gamepad. */
export default function RightNow() {
  const compact = useMediaQuery(BELOW_MD);
  const { ref, scale } = useStageScale(DESK_W, 1, !compact);
  const cluster = useStageScale(CLUSTER_W, 1.25, compact);
  const collage = useRef<HTMLDivElement>(null);
  const inView = useInView(collage, { amount: 0.4 });

  return (
    <section className={s.section} aria-labelledby="right-now">
      <motion.div
        className={s.intro}
        variants={revealStagger(0.12)}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span className={s.kicker} variants={revealUp}>{rightNow.kicker}</motion.span>
        <motion.h2
          id="right-now"
          className={s.title}
          variants={revealStagger(0.09)}
          aria-label={`${rightNow.title} ${rightNow.titleAccent}`}
        >
          <RevealWords text={rightNow.title} />
          {'\u00a0'}
          <RevealWords text={rightNow.titleAccent} em />
        </motion.h2>
        <motion.p className={s.text} variants={revealUp}>{rightNow.text}</motion.p>
        <motion.div className={s.stamp} variants={stampIn}>{rightNow.updated}</motion.div>
      </motion.div>

      <div
        ref={ref}
        className={s.deskWrap}
        style={compact ? undefined : { height: DESK_H * scale }}
      >
        {/* Objects are set down on the desk one by one as it scrolls in. */}
        <motion.div
          ref={collage}
          className={s.desk}
          data-in-view={inView || undefined}
          style={compact ? undefined : { scale }}
          variants={revealStagger(0.16, 0.15)}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Notebook />
          {compact ? (
            <div ref={cluster.ref} className={s.clusterWrap} style={{ height: CLUSTER_H * cluster.scale }}>
              <div className={s.cluster} style={{ scale: String(cluster.scale) }}>
                <Reading />
                <Gamepad />
                <Record />
              </div>
            </div>
          ) : (
            <>
              <Gamepad />
              <div className={s.row}>
                <Reading />
                <Record />
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
