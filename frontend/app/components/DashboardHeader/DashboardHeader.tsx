import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './DashboardHeader.module.scss';
import type { User } from '../../../lib/types/auth';
import LogoutButton from '../LogoutButton/LogoutButton';
interface DashboardHeaderProps {
  searchBar: ReactNode;
  user: User | null;
}

export default function DashboardHeader({
  searchBar,
  user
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

        {user && (
          <Link href="/add-resource" className={styles.addButton}>
            <span aria-hidden="true">+</span>
            <span>Add Resource</span>
          </Link>
        )}

        {user ? (
          <>
            <Link
              href="/profile"
              className={styles.profile}
              aria-label="My profile"
            >
              {user.name?.charAt(0).toUpperCase() ||
                user.email.charAt(0).toUpperCase()}
            </Link>

            {user.role === 'SUPER_ADMIN' && (
              <Link href="/admin/users">Manage Users</Link>
            )}

            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}
