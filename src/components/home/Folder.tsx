import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { WorkFolder } from '../../content/home';
import { folderSpring, easeOut } from '../../motion/springs';
import { PaperLabel, Polaroid } from '../paper';
import styles from './FolderStack.module.css';

export type FolderState = 'rest' | 'open' | 'pushed';

const peekShadow = { boxShadow: '0 10px 20px -10px rgba(40,25,15,.45)' };

/** Tab row + body shell shared by work folders and the About folder. */
export function FolderShell({
  tab,
  tabAt,
  dark,
  sheets = 'default',
  bodyClassName,
  style,
  children,
}: {
  tab: string;
  tabAt: string;
  dark?: boolean;
  sheets?: 'default' | 'right';
  bodyClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const tabRow = (
    tabAt === 'right' ? { justifyContent: 'flex-end' } : { '--tab-at': tabAt === 'left' ? '0px' : tabAt }
  ) as CSSProperties;

  const radius =
    tabAt === 'left' ? '0 20px 20px 20px' : tabAt === 'right' ? '20px 0 20px 20px' : '20px';

  return (
    <>
      <div className={styles.tabRow} style={tabRow}>
        <div className={`${styles.tab} ${dark ? styles.tabDark : ''}`} style={style}>
          {tab}
        </div>
      </div>
      <div
        className={`${styles.body} ${dark ? styles.bodyDark : ''} ${bodyClassName ?? ''}`}
        style={{ ...style, borderRadius: radius }}
      >
        <div aria-hidden="true" className={`${styles.sheetBack} ${sheets === 'right' ? styles.sheetBackRight : ''}`} />
        <div aria-hidden="true" className={`${styles.sheetFront} ${sheets === 'right' ? styles.sheetFrontRight : ''}`} />
        <div aria-hidden="true" className={`${styles.crease} ${dark ? styles.creaseDark : ''}`} />
        {children}
      </div>
    </>
  );
}

/** One work folder: collapsed to tab + title strip, peeks and expands on hover or tap. */
export default function Folder({
  folder,
  state,
  lift = 36,
  onClick,
}: {
  folder: WorkFolder;
  state: FolderState;
  /** How far the peeking photos rise when the folder opens. */
  lift?: number;
  /** Touch: the first tap opens the folder instead of following the link. */
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const open = state === 'open';
  const rise = open ? -lift : 0;

  return (
    <Link to={`/work/${folder.category}`} className={styles.link} onClick={onClick}>
      <FolderShell tab={folder.tab} tabAt={folder.tabAt} style={{ backgroundColor: folder.color }}>
        <div className={styles.text}>
          <div className={styles.title}>{folder.title}</div>
          <motion.p
            className={styles.desc}
            initial={false}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{
              opacity: { duration: 0.5, delay: open ? 0.1 : 0 },
              y: { duration: 0.8, ease: easeOut },
            }}
          >
            {folder.description}
          </motion.p>
        </div>

        <div className={styles.peeks} style={folder.peekAt} aria-hidden="true">
          {folder.photos.map((p) => (
            <motion.div
              key={p.caption}
              initial={false}
              animate={{ y: rise }}
              transition={folderSpring}
            >
              <Polaroid caption={p.caption} width={p.width} height={p.height} rotate={p.rotate} style={peekShadow} />
            </motion.div>
          ))}
          <motion.div
            className={styles.labelPeek}
            initial={false}
            animate={{ y: rise }}
            transition={folderSpring}
          >
            <PaperLabel rotate={folder.label.rotate}>
              {folder.label.lines[0]}
              <br />
              {folder.label.lines[1]}
            </PaperLabel>
          </motion.div>
        </div>
      </FolderShell>
    </Link>
  );
}
