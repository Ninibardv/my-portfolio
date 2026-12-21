import { Barcode, Picture, Placeholder } from '../../paper';
import { badge } from '../../../content/site';
import styles from './Badge.module.css';

export default function IdCard() {
  return (
    <div className={styles.card}>
      <div className={styles.photoCol}>
        <div className={styles.stamp}>
          {badge.photo ? (
            <Picture src={badge.photo} alt={badge.photoAlt} width={110} height={150} className={styles.photo} eager />
          ) : (
            <Placeholder height={150} label={badge.photoAlt} />
          )}
        </div>
        <Barcode height={34} />
      </div>
      <div className={styles.info}>
        <div className={styles.kicker}>{badge.kicker}</div>
        <div className={styles.title}>{badge.title}</div>
        <div className={styles.accent}>{badge.accent}</div>
        <div className={styles.meta}>
          {badge.meta.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div className={styles.signature}>{badge.signature}</div>
      </div>
    </div>
  );
}
