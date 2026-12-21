import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { howIWork } from '../../../content/home';
import { BELOW_SM, useMediaQuery } from '../../../hooks/useMediaQuery';
import { easeOut } from '../../../motion/springs';
import { Placeholder, Pushpin, Starred } from '../../paper';
import s from './HowIWork.module.css';

const { card } = howIWork;

function Arrow() {
  return (
    <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden="true" className={s.arrow}>
      <path d="M3 15 C 14 4, 28 4, 39 12" strokeDasharray="3 4" />
      <path d="M33 6 L40 12 L33 17" strokeLinejoin="round" />
    </svg>
  );
}

function Sketch() {
  return (
    <div className={`${s.frame} ${s.sketch}`}>
      <span aria-hidden="true" className={s.sketchTape} />
      <svg
        viewBox="0 0 220 200"
        width="100%"
        height="100%"
        aria-hidden="true"
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 10 C 80 6, 150 12, 206 9 C 209 70, 204 130, 207 190 C 140 193, 70 188, 12 191 C 9 130, 15 70, 14 10 Z" />
        <path d="M52 40 c -14 0 -18 22 -2 24 c 16 2 18 -24 2 -24" />
        <path d="M74 46 C 100 44, 120 47, 150 45" />
        <path d="M74 58 C 92 57, 104 59, 122 57" />
        <path d="M30 92 C 90 90, 140 93, 190 91" />
        <path d="M30 106 C 80 105, 120 107, 170 105" />
        <path d="M30 120 C 70 119, 100 121, 140 119" />
        <path d="M40 150 C 90 147, 140 151, 182 148 C 184 160, 181 170, 183 178 C 130 180, 80 176, 38 179 C 36 168, 39 160, 40 150 Z" />
        <path d="M150 26 l 14 -10 M 160 30 l 18 -4" stroke="var(--pink-deep)" />
      </svg>
      <span className={s.friendlier}>friendlier?</span>
    </div>
  );
}

function Wireframe() {
  return (
    <div className={`${s.frame} ${s.wire}`}>
      <Pushpin className={s.wirePin} />
      <div className={s.wireCard} aria-hidden="true">
        <div className={s.wireHead}>
          <div className={s.wireAvatar} />
          <div className={s.wireLines}>
            <div className={s.bar} style={{ width: '70%', height: 10 }} />
            <div className={s.bar} style={{ width: '45%' }} />
          </div>
        </div>
        <div style={{ height: 4 }} />
        <div className={s.bar} style={{ width: '100%' }} />
        <div className={s.bar} style={{ width: '85%' }} />
        <div className={s.bar} style={{ width: '60%' }} />
        <div className={s.wireButton} />
      </div>
      <span className={s.spec}>44px</span>
    </div>
  );
}

function Heart() {
  return (
    <svg width="13" height="12" viewBox="0 0 24 21" aria-hidden="true">
      <path d="M12 20.5 2.6 11.6A5.6 5.6 0 0 1 10.5 3.7L12 5.2l1.5-1.5a5.6 5.6 0 0 1 7.9 7.9Z" fill="var(--pink)" />
    </svg>
  );
}

function Ui() {
  return (
    <div className={`${s.frame} ${s.ui}`}>
      <div className={s.uiCard}>
        <div className={s.uiHead}>
          <Placeholder width={44} height={44} className={s.uiAvatar} />
          <div className={s.uiWho}>
            <span className={s.uiName}>{card.name}</span>
            <span className={s.uiRole}>{card.role}</span>
          </div>
        </div>
        <p className={s.uiText}>{card.text}</p>
        {/* A picture of a button, not a real one. */}
        <div className={s.uiButton} aria-hidden="true">
          {card.button}
          <Heart />
        </div>
      </div>
    </div>
  );
}

/* Syntax colours for the code frame. */
const P = ({ children }: { children: ReactNode }) => <span className={s.punct}>{children}</span>;
const T = ({ children }: { children: ReactNode }) => <span className={s.tag}>{children}</span>;
const A = ({ children }: { children: ReactNode }) => <span className={s.attr}>{children}</span>;
const Q = ({ children }: { children: ReactNode }) => <span className={s.str}>{children}</span>;

const codeLines: ReactNode[] = [
  <><P>&lt;</P><T>Card</T> <A>tone</A><P>=</P><Q>"pink"</Q><P>&gt;</P></>,
  <>{'  '}<P>&lt;</P><T>Avatar</T> <A>src</A><P>={'{me}'} /&gt;</P></>,
  <>{'  '}<P>&lt;</P><T>Title</T><P>&gt;</P>{card.name}<P>&lt;/</P><T>Title</T><P>&gt;</P></>,
  <>{'  '}<P>&lt;</P><T>Text</T><P>&gt;</P>…<P>&lt;/</P><T>Text</T><P>&gt;</P></>,
  <>{'  '}<P>&lt;</P><T>Button</T> <A>icon</A><P>=</P><Q>"heart"</Q><P>&gt;</P></>,
  <>{'    '}{card.button}</>,
  <>{'  '}<P>&lt;/</P><T>Button</T><P>&gt;</P></>,
  <><P>&lt;/</P><T>Card</T><P>&gt;</P></>,
];

function Code() {
  return (
    <div className={`${s.frame} ${s.code}`}>
      <div className={s.codeBar}>
        <span className={s.light} style={{ background: 'var(--pink)' }} />
        <span className={s.light} style={{ background: 'var(--beige)' }} />
        <span className={s.light} style={{ background: 'var(--blue)' }} />
        <span className={s.file}>{card.file}</span>
      </div>
      <pre className={s.codeBody} aria-label={`${card.file}: the same card as a React component`}>
        {codeLines.map((line, i) => (
          <span key={i} className={s.line}>
            <span className={s.lineNo} aria-hidden="true">{i + 1}</span>
            {line}
            {'\n'}
          </span>
        ))}
      </pre>
      <span className={s.shipped}>SHIPPED ✓</span>
    </div>
  );
}

const frames = [Sketch, Wireframe, Ui, Code];

/** Home: one card shown as sketch → wireframe → UI → code. */
export default function HowIWork() {
  const phone = useMediaQuery(BELOW_SM);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Phone carousel: which frame is snapped in.
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    if (!slide) return;
    const step = slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
    setActive(Math.min(frames.length - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' });
  };

  return (
    <section className={s.section} aria-labelledby="how-i-work">
      <div className={s.head}>
        <div className={s.headText}>
          <span className={s.kicker}>{howIWork.kicker}</span>
          <h2 id="how-i-work" className={s.title}>
            {howIWork.title} <em>{howIWork.titleAccent}</em>
          </h2>
        </div>
        <p className={s.note}>
          <Starred text={howIWork.note} />
        </p>
      </div>

      <div ref={track} className={s.track} onScroll={phone ? onScroll : undefined}>
        {howIWork.steps.map((step, i) => {
          const Frame = frames[i];
          return (
            <motion.div
              key={step.step}
              className={s.slide}
              initial={{ opacity: 0, y: phone ? 24 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: phone ? 0 : 0.3 }}
              transition={{ duration: phone ? 0.56 : 0.7, ease: easeOut, delay: phone ? 0 : i * 0.12 }}
            >
              <div className={s.stage}>
                <Frame />
                <div className={s.caption}>
                  <span className={s.kicker}>{step.step}</span>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <p className={s.stepText}>{step.text}</p>
                </div>
                {i < frames.length - 1 && <Arrow />}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className={s.dots}>
        {howIWork.steps.map((step, i) => (
          <button
            key={step.step}
            type="button"
            className={s.dot}
            aria-label={`Show step ${i + 1}: ${step.title}`}
            aria-current={active === i ? 'step' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
