import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { getCategory } from '../../content/categories';
import { getProject, projectsIn } from '../../content/projects';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import { projectTabId } from '../../motion/layoutIds';
import {
  DesignSystem,
  HeroShot,
  Overview,
  Process,
  ProblemGoals,
  Reflection,
  Research,
  Results,
  Solution,
  TitleMeta,
} from '../../components/case/sections';
import NotFound from '../NotFound';
import Reveal from '../../components/motion/Reveal';
import s from '../../components/case/case.module.css';

export default function CaseStudy() {
  const { category: catSlug, slug } = useParams();
  const category = getCategory(catSlug);
  const project = getProject(catSlug, slug);
  if (!category || !project) return <NotFound />;

  const siblings = projectsIn(category.slug);
  const next = siblings[(siblings.indexOf(project) + 1) % siblings.length];
  const [back, front] = project.colors;
  // Opened-folder paper: the project's colour softened towards paper (#F7C9D4 → ≈#F7E1E6).
  const paper = `color-mix(in srgb, ${back} 45%, var(--paper-light))`;

  return (
    <PageShell bottom={100}>
      <PageMeta title={project.title} description={project.summary} />
      <Link to={`/work/${category.slug}`} className={s.crumb}>
        ← {category.number} {category.label} / {project.title.toUpperCase()}
      </Link>

      <div className={s.tabRow}>
        <motion.div layoutId={projectTabId(project.slug)} className={s.tab} style={{ backgroundColor: front }}>
          PROJECT {project.number}
        </motion.div>
      </div>

      <article className={s.article} style={{ backgroundColor: paper }}>
        <Reveal amount={0.15}>
          <TitleMeta p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <HeroShot p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Overview p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <ProblemGoals p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Research p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Process p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Solution p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <DesignSystem p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Results p={project} />
        </Reveal>
        <Reveal amount={0.15}>
          <Reflection p={project} />
        </Reveal>
      </article>

      <Reveal amount={0.3}>
      <nav className={s.pager} aria-label="More projects">
        <Link to={`/work/${category.slug}`} className={s.pagerLink} style={{ backgroundColor: category.color }}>
          <span className={s.lbl}>← Back to folder</span>
          <span className={s.pagerTitle}>All {category.short} projects</span>
        </Link>
        {next !== project && (
          <Link
            to={`/work/${category.slug}/${next.slug}`}
            className={`${s.pagerLink} ${s.pagerNext}`}
            style={{ backgroundColor: next.colors[1] }}
          >
            <span className={s.lbl}>Next project →</span>
            <span className={s.pagerTitle}>{next.title}</span>
          </Link>
        )}
      </nav>
      </Reveal>
    </PageShell>
  );
}
