import { Link } from 'react-router';
import PageShell from '../components/layout/PageShell';
import PageMeta from '../components/layout/PageMeta';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <PageShell>
      <PageMeta title="Lost page" />
      <div className={styles.stub}>
        <p className={styles.hand}>this one isn't in any folder ↓</p>
        <h1 className={styles.title}>
          Lost <em>page.</em>
        </h1>
        <nav className={styles.nav} aria-label="Go back">
          <Link to="/">Back to the desk</Link>
        </nav>
      </div>
    </PageShell>
  );
}
