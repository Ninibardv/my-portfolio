import { Link } from 'react-router';
import { footerLinks } from '../../content/home';
import { site } from '../../content/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 {site.name}</span>
      <nav className={styles.nav} aria-label="Footer">
        {footerLinks.map((l) =>
          l.href.startsWith('/') ? (
            <Link key={l.label} to={l.href}>{l.label}</Link>
          ) : (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ),
        )}
      </nav>
    </footer>
  );
}
