import { useId } from 'react';
import styles from './Badge.module.css';

/** Metal hardware: crimp, swivel, ring and lobster clasp. */
export default function Hook() {
  const metal = useId();
  const fill = `url(#${metal})`;
  return (
    <svg className={styles.hook} width="48" height="78" viewBox="0 0 48 78" aria-hidden="true">
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8E8A84" />
          <stop offset=".35" stopColor="#F2F0EC" />
          <stop offset=".6" stopColor="#B7B3AC" />
          <stop offset="1" stopColor="#77736D" />
        </linearGradient>
      </defs>
      <rect x="9" y="0" width="30" height="14" rx="3" fill={fill} stroke="#5E5A54" strokeWidth="1" />
      <rect x="20" y="13" width="8" height="9" fill={fill} stroke="#5E5A54" strokeWidth="1" />
      <circle cx="24" cy="30" r="8" fill="none" stroke={fill} strokeWidth="4" />
      <ellipse cx="24" cy="55" rx="10" ry="17" fill="none" stroke={fill} strokeWidth="5" />
      <path d="M31 46 L33 60" stroke="#5E5A54" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
