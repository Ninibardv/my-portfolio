import { Link, NavLink, useLocation } from 'react-router';
import { site } from '../../content/site';
import MobileMenu from './MobileMenu';
import styles from './Header.module.css';

/**
 * `home`: 3-column grid (1fr auto 1fr) with the nav exactly centred.
 * `inner`: name on the left, nav on the right.
 */
export default function Header({ variant = 'inner' }: { variant?: 'home' | 'inner' }) {
  const { pathname } = useLocation();

  if (variant === 'home') {
    return (
      <header className={`${styles.header} ${styles.home}`}>
        <div>
          {site.tagline[0]}
          <br />
          {site.tagline[1]}
        </div>
        <nav className={`${styles.nav} ${styles.wide}`} aria-label="Main">
          <a href="#work" className={styles.link}>Work</a>
          <Link to="/cv" className={styles.link}>About &amp; CV</Link>
          <Link to="/contact" className={styles.pill}>Let's talk</Link>
        </nav>
        <div className={`${styles.end} ${styles.wide}`}>
          {site.location}
          <br />
          {site.status}
        </div>
        <div className={styles.compact}>
          <Link to="/contact" className={styles.pill}>Let's talk</Link>
          <MobileMenu />
        </div>
      </header>
    );
  }

  const onContact = pathname === '/contact';

  return (
    <header className={`${styles.header} ${styles.inner} ${onContact ? styles.ruled : ''}`}>
      <Link to="/" className={`${styles.link} ${styles.name}`}>{site.name}</Link>
      <nav className={styles.nav} aria-label="Main">
        <Link
          to="/work/product-design"
          className={`${styles.link} ${styles.wide} ${pathname.startsWith('/work') ? styles.active : ''}`}
          aria-current={pathname.startsWith('/work') ? 'page' : undefined}
        >
          Work
        </Link>
        <NavLink
          to="/cv"
          className={({ isActive }) => `${styles.link} ${styles.wide} ${isActive ? styles.active : ''}`}
        >
          CV
        </NavLink>
        <Link
          to="/contact"
          className={`${styles.pill} ${onContact ? styles.pillActive : ''}`}
          aria-current={onContact ? 'page' : undefined}
        >
          Let's talk
        </Link>
        <MobileMenu />
      </nav>
    </header>
  );
}
