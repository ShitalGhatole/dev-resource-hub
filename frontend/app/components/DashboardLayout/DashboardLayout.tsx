import type { ReactNode } from 'react';
import styles from './DashboardLayout.module.scss';

interface DashboardLayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  mobileFilters: ReactNode;
  children: ReactNode;
}

export default function DashboardLayout({
  header,
  sidebar,
  mobileFilters,
  children,
}: DashboardLayoutProps) {
  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        {sidebar}
      </aside>

      <div className={styles.content}>
        <header className={styles.header}>
          {header}
        </header>

        <div className={styles.mobileFilters}>
          {mobileFilters}
        </div>

        <main className={styles.main}>
          {children}
        </main>
      </div>
    </div>
  );
}