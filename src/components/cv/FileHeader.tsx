import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { placeOnDesk, revealStagger, revealUp, stampIn } from '../../motion/reveal';
import { RevealWords } from '../motion/RevealWords';
import { cvHeader } from '../../content/cv';
import { site } from '../../content/site';
import { easeOut } from '../../motion/springs';
import { Picture, Placeholder } from '../paper';
import s from './cv.module.css';

/**
 * Dark "personnel file" folder: name, role, summary, photo + OPEN TO WORK stamp.
 * Entrance: the folder slides up, the name rises line by line, the rest
 * follows, then the photo is set down and the stamp thumps on.
 */
const folderIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export default function FileHeader() {
  return (
    <motion.div variants={folderIn} initial="hidden" animate="shown">
      <div className={s.tabRow} style={{ marginTop: 48 }}>
        <div className={`${s.tab} ${s.tabDark}`}>{cvHeader.tab}</div>
      </div>
      <div className={s.file}>
        <motion.div className={s.fileText} variants={revealStagger(0.1, 0.2)}>
          <motion.span className={s.lbl} style={{ color: '#C9C1B4' }} variants={revealUp}>
            {cvHeader.kicker}
          </motion.span>
          <motion.h1 className={s.name} variants={revealStagger(0.1)} aria-label={cvHeader.nameLines.join(' ')}>
            <RevealWords text={cvHeader.nameLines[0]} />
            <br />
            <RevealWords text={cvHeader.nameLines[1]} />
          </motion.h1>
          <motion.p className={s.role} variants={revealUp}>
            {cvHeader.roleBefore} <em>{cvHeader.roleAmp}</em> {cvHeader.roleAfter}
          </motion.p>
          <motion.p className={s.summary} variants={revealUp}>{cvHeader.summary}</motion.p>
          <motion.div className={s.ctas} variants={revealUp}>
            <a href={site.cvPdf} download className={`${s.btn} ${s.btnPink}`}>Download CV (PDF)</a>
            <Link to="/contact" className={`${s.btn} ${s.btnGhost}`}>Get in touch</Link>
          </motion.div>
        </motion.div>
        <motion.div className={s.photoCol} variants={revealStagger(0.35, 0.55)}>
          <motion.figure className={s.photo} variants={placeOnDesk} custom={1}>
            {cvHeader.photo ? (
              <Picture src={cvHeader.photo} alt={site.name} width={220} height={260} eager />
            ) : (
              <Placeholder width={220} height={260} label="[ your photo ]" className={s.photoPh} />
            )}
          </motion.figure>
          <motion.div className={s.stamp} aria-label="Open to work, 2026" variants={stampIn}>
            {cvHeader.stamp.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
