import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { categories, getCategory } from '../../content/categories';
import { filters, projectsIn } from '../../content/projects';
import type { ProjectKind } from '../../content/projects';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import FilterPills from '../../components/work/FilterPills';
import FolderCard from '../../components/work/FolderCard';
import NotFound from '../NotFound';
import Reveal from '../../components/motion/Reveal';
import { RevealWords } from '../../components/motion/RevealWords';
import { revealStagger, revealUp } from '../../motion/reveal';
import styles from './Work.module.css';

type FilterKey = 'all' | ProjectKind;

export default function Work() {
  const { category: slug } = useParams();
  const category = getCategory(slug);
  const [filter, setFilter] = useState<FilterKey>('all');

  const all = useMemo(() => (category ? projectsIn(category.slug) : []), [category]);

  if (!category) return <NotFound />;

  // Only offer filters that have something behind them.
  const options = filters
    .map((f) => ({ ...f, count: f.key === 'all' ? all.length : all.filter((p) => p.kind === f.key).length }))
    .filter((f) => f.count > 0);
  // A filter picked in another folder may not exist here; fall back to All.
  const active: FilterKey = options.some((o) => o.key === filter) ? filter : 'all';
  const shown = active === 'all' ? all : all.filter((p) => p.kind === active);
  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <PageShell>
      <PageMeta title={`${category.short} projects`} description={`Projects from the ${category.short} folder — ${category.intro}`} />
      <motion.div className={styles.intro} variants={revealStagger(0.12, 0.1)} initial="hidden" animate="shown">
        <div className={styles.introText}>
          <motion.div variants={revealUp}>
            <Link to="/#work" className={styles.crumb}>
              ← ALL FOLDERS / {category.number} {category.label}
            </Link>
          </motion.div>
          <motion.h1
            className={styles.title}
            variants={revealStagger(0.06)}
            aria-label={`Projects tucked inside my ${category.short} folder`}
          >
            <RevealWords text="Projects" /> <RevealWords text="tucked" em /> <RevealWords text="inside" />
            <br />
            <RevealWords text={`my ${category.short} folder`} />
          </motion.h1>
        </div>
        <motion.p className={styles.lead} variants={revealUp}>{category.intro}</motion.p>
      </motion.div>

      <Reveal>
        <FilterPills options={options} value={active} onChange={setFilter} />
      </Reveal>

      <motion.div layout className={styles.grid}>
        {/* Cards rise in one after another on arrival and when the filter changes. */}
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.07 },
              }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <FolderCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal>
      <nav className={styles.others} aria-label="Other folders">
        <span className={styles.othersLabel}>OTHER FOLDERS</span>
        <div className={styles.tabs}>
          {others.map((c) => (
            <Link key={c.slug} to={`/work/${c.slug}`} className={styles.tab} style={{ backgroundColor: c.color }}>
              {c.number} — {c.label}
            </Link>
          ))}
          <Link to="/cv" className={`${styles.tab} ${styles.tabDark}`}>04 — CV</Link>
        </div>
      </nav>
      </Reveal>
    </PageShell>
  );
}
