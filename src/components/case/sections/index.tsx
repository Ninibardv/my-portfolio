// Case study sections, in page order (HANDOFF.md §4 "Case study").
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Project } from '../../../content/projects';
import { Picture, Placeholder } from '../../paper';
import { BELOW_SM, useMediaQuery } from '../../../hooks/useMediaQuery';
import s from '../case.module.css';

const n2 = (i: number) => String(i + 1).padStart(2, '0');

/** Image if there is one, striped placeholder otherwise. */
function Shot({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return src ? (
    <Picture src={src} alt={alt} />
  ) : (
    <Placeholder width="100%" height="100%" label={label} />
  );
}

/** Heading with one italic phrase. `after` is appended as-is (include its leading space/comma). */
function H2({ before, accent, after = '' }: { before: string; accent: string; after?: string }) {
  return (
    <h2 className={s.h2}>
      {before} <em>{accent}</em>
      {after}
    </h2>
  );
}

export function TitleMeta({ p }: { p: Project }) {
  const rows: [string, ReactNode, boolean?][] = [
    ['Role', p.role],
    ['Timeline', p.timeline],
    ['Platform', p.platform],
    ['Team', p.team],
    ['Tools', p.tools.join(' · '), true],
  ];
  return (
    <div className={s.top}>
      <div className={s.titleCol}>
        <h1 className={s.title}>{p.title}</h1>
        <p className={s.summary}>{p.summary}</p>
      </div>
      <dl className={s.meta}>
        {rows.map(([k, v, wide]) => (
          <div key={k} className={wide ? s.metaWide : undefined}>
            <dt className={s.lbl}>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function HeroShot({ p }: { p: Project }) {
  return (
    <div className={s.hero}>
      <div className={s.heroImg}>
        <Shot src={p.cover} alt={`${p.title} — final UI`} label="[ hero shot — final UI on device ]" />
      </div>
      <div aria-hidden="true" className={s.heroTape} />
      <p className={s.heroNote}>{p.problemOneLiner}</p>
    </div>
  );
}

export function Overview({ p }: { p: Project }) {
  return (
    <section className={s.overview}>
      <div className={`${s.overviewText} ${s.stack16}`}>
        <span className={s.lbl}>01 — Overview</span>
        <H2 before="The" accent="context" />
        <p className={s.body}>{p.overview}</p>
      </div>
      <ul className={s.owned} aria-label="What I owned">
        <li className={s.lbl} aria-hidden="true">What I owned</li>
        {p.owned.map((r) => (
          <li key={r} className={s.ownedItem}>
            <span aria-hidden="true" className={s.check}>✓</span>
            {r}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProblemGoals({ p }: { p: Project }) {
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>02 — Problem &amp; goals</span>
      <H2 before="What we set out" accent="to fix" />
      <p className={s.body} style={{ maxWidth: 760 }}>{p.problem}</p>
      <div className={s.goals}>
        {p.goals.map((g, i) => (
          <div key={g + i} className={s.goal}>
            <span className={s.goalN}>GOAL {n2(i)}</span>
            <span className={s.goalT}>{g}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const insightTilt = [-1.5, 1, -0.5];

export function Research({ p }: { p: Project }) {
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>03 — Research</span>
      <div className={s.researchHead}>
        <H2 before="What I" accent="learned" after=" from users" />
        <ul className={s.chips}>
          {p.research.methods.map((m) => (
            <li key={m} className={s.chip}>{m}</li>
          ))}
        </ul>
      </div>
      <div className={s.insights}>
        {p.research.insights.map((t, i) => (
          <div key={t + i} className={s.insight} style={{ transform: `rotate(${insightTilt[i % 3]}deg)` }}>
            <span className={s.lbl}>Insight {n2(i)}</span>
            <span className={s.insightT}>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const stepTilt = [-3, 2, -1.5, 2.5];

export function Process({ p }: { p: Project }) {
  // Phones: max ±2deg so the captions stay readable (HANDOFF §9).
  const tilt = useMediaQuery(BELOW_SM) ? 0.6 : 1;
  return (
    <section className={s.stack28} style={{ gap: 32 }}>
      <span className={s.lbl}>04 — Process</span>
      <H2 before="How it" accent="came together" />
      <div className={s.steps}>
        {p.process.map((step, i) => (
          <motion.figure
            key={step.title}
            className={s.step}
            initial={false}
            animate={{ rotate: stepTilt[i % 4] * tilt, scale: 1 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className={s.stepImg}>
              <Shot src={step.image} alt={step.title} />
            </div>
            <figcaption>
              <span className={s.lbl}>Step {n2(i)}</span>
              <span className={s.stepT}>{step.title}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

export function Solution({ p }: { p: Project }) {
  return (
    <section className={s.screens}>
      <div className={s.stack16}>
        <span className={s.lbl}>05 — Solution</span>
        <H2 before="Key screens & the" accent="why" after=" behind them" />
      </div>
      {p.screens.map((k, i) => (
        <div key={k.title + i} className={`${s.screen} ${i % 2 ? s.screenFlip : ''}`}>
          <div className={s.phone}>
            <div className={s.phoneScreen}>
              <Shot src={k.image} alt={k.title} />
            </div>
          </div>
          <div className={s.screenText}>
            <span aria-hidden="true" className={s.screenN}>{n2(i)}</span>
            <h3 className={s.screenTitle}>{k.title}</h3>
            <p className={s.body}>{k.why}</p>
            {k.beforeAfter && <div className={s.beforeAfter}>↳ {k.beforeAfter}</div>}
          </div>
        </div>
      ))}
    </section>
  );
}

export function DesignSystem({ p }: { p: Project }) {
  return (
    <section className={s.system}>
      <div className={`${s.systemText} ${s.stack16}`}>
        <span className={s.lbl}>06 — Design system</span>
        <H2 before="Small" accent="system" after=", big consistency" />
        <p className={s.body}>{p.designSystem.intro}</p>
      </div>
      <div className={s.systemCard}>
        <div className={s.swatches}>
          {p.designSystem.swatches.map((c) => (
            <div key={c} className={s.swatch}>
              <div className={s.swatchChip} style={{ background: c }} />
              <span>{c}</span>
            </div>
          ))}
        </div>
        <div className={s.typeRow}>
          <span aria-hidden="true" className={s.typeAa}>Aa</span>
          <span className={s.typeSpec}>{p.designSystem.type}</span>
        </div>
      </div>
    </section>
  );
}

export function Results({ p }: { p: Project }) {
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>07 — Results</span>
      <H2 before="What" accent="changed" />
      <div className={s.results}>
        {p.results.map((m, i) => (
          <div key={m.label + i} className={s.result}>
            <span className={s.resultV}>{m.value}</span>
            <span className={s.resultT}>{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reflection({ p }: { p: Project }) {
  return (
    <section className={s.reflection}>
      <div className={s.reflectionHead}>
        <span className={s.lbl}>08 — Reflection</span>
        <H2 before="What I'd do" accent="differently" />
      </div>
      <p className={s.reflectionNote}>{p.reflection}</p>
    </section>
  );
}
