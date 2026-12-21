import { Link } from 'react-router';
import { motion } from 'motion/react';
import { contactHero } from '../../content/contact';
import { site } from '../../content/site';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import TearOffFlyer from '../../components/contact/TearOffFlyer';
import Letter from '../../components/contact/Letter';
import { RevealWords } from '../../components/motion/RevealWords';
import { revealStagger, revealUp, stampIn } from '../../motion/reveal';
import s from '../../components/contact/contact.module.css';

export default function Contact() {
  return (
    <PageShell>
      <PageMeta title="Contact" description="Take a tab or write me a letter — available for work." />
      <motion.section className={s.hero} variants={revealStagger(0.12, 0.1)} initial="hidden" animate="shown">
        <div className={s.heroText}>
          <motion.p className={s.intro} variants={revealUp}>{contactHero.intro}</motion.p>
          <motion.h1
            className={s.title}
            variants={revealStagger(0.08)}
            aria-label={`${contactHero.titleBefore} ${contactHero.titleAccent}`}
          >
            <RevealWords text={contactHero.titleBefore} />
            <br />
            <RevealWords text={contactHero.titleAccent} em />
          </motion.h1>
        </div>
        <motion.div className={s.heroMeta} variants={revealStagger(0.2, 0.3)}>
          <motion.div className={s.stamp} variants={stampIn}>
            {contactHero.stamp.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </motion.div>
          <motion.div className={s.facts} variants={revealUp}>
            {contactHero.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      <div className={s.columns}>
        <TearOffFlyer />
        <Letter />
      </div>

      <footer className={s.footer}>
        <span>© 2026 {site.name}</span>
        <Link to="/">Back to the folders ↑</Link>
      </footer>
    </PageShell>
  );
}
