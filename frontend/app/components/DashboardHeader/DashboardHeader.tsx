import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './DashboardHeader.module.scss';

interface DashboardHeaderProps {
  searchBar: ReactNode;
}

export default function DashboardHeader({
  searchBar,
}: DashboardHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.brand}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>◇</span>
          <span>Dev Hub</span>
        </Link>
      </div>

      <div className={styles.search}>
        {searchBar}
      </div>

      <div className={styles.actions}>
        <span className={styles.notification} aria-label="Notifications">
          ♧
        </span>

        <button
          type="button"
          className={styles.addButton}
          disabled
          title="Coming soon"
        >
          <span aria-hidden="true">+</span>
          <span>Add Resource</span>
        </button>

        <div
          className={styles.profile}
          aria-label="User profile"
        >
          S
        </div>
      </div>
    </div>
  );
}
