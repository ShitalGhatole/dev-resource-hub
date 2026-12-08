import Link from 'next/link';
import styles from './MobileBottomNav.module.scss';

export default function MobileBottomNav() {
  return (
    <nav className={styles.bottomNav} aria-label="Mobile navigation">
      <button type="button" className={styles.navItem}>
        <span aria-hidden="true">☷</span>
        <span>Filter</span>
      </button>

      <button
        type="button"
        className={styles.addButton}
        disabled
        title="Coming soon"
        aria-label="Add resource"
      >
        +
      </button>

      <Link href="/profile" className={styles.navItem}>
        <span aria-hidden="true">◉</span>
        <span>Profile</span>
      </Link>
    </nav>
  );
}
