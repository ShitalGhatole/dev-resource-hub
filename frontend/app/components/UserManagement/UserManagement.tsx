'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { deactivateUser, getUsers } from '../../../lib/api/users';
import type { CurrentUser } from '../../../lib/types/auth';
import styles from './UserManagement.module.scss';

export default function UserManagement() {
  const router = useRouter();
  const [users, setUsers] = useState<CurrentUser[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
  'all' | 'active' | 'inactive'
>('all');

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data.users))
      .catch((error) => {
        setError(error instanceof Error ? error.message : 'Unable to fetch users');
      })
      .finally(() => setIsLoading(false));
  }, []);

  async function handleDeactivate(user: CurrentUser) {
    if (!window.confirm(`Deactivate ${user.name || user.email}?`)) return;

    setError('');

    try {
      await deactivateUser(user.id);

      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item.id === user.id ? { ...item, isActive: false } : item
        )
      );

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Unable to deactivate user'
      );
    }
  }

  const activeCount = users.filter((user) => user.isActive).length;
  const inactiveCount = users.length - activeCount;

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    const matchesSearch =
      (user.name || '').toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && user.isActive) ||
      (statusFilter === 'inactive' && !user.isActive);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className={styles.management}>
      <header className={styles.heading}>
        <div>
          <h1>Users</h1>
          <p>Manage accounts registered on Dev Resource Hub.</p>
        </div>
      </header>

      <section className={styles.stats}>
        <div className={styles.statCard}>
          <h2>{users.length}</h2>
          <p>Total users</p>

          <div className={styles.statBar}>
            <span style={{ width: `${users.length ? (activeCount / users.length) * 100 : 0}%` }} />
            <span style={{ width: `${users.length ? (inactiveCount / users.length) * 100 : 0}%` }} />
          </div>

          <div className={styles.statLabels}>
            <button
              type="button"
              className={`${styles.activeLabel} ${
                statusFilter === 'active' ? styles.selectedFilter : ''
              }`}
              aria-pressed={statusFilter === 'active'}
              onClick={() =>
                setStatusFilter((current) =>
                  current === 'active' ? 'all' : 'active'
                )
              }
            >
              ● Active {activeCount}
            </button>

            <button
              type="button"
              className={`${styles.inactiveLabel} ${
                statusFilter === 'inactive' ? styles.selectedFilter : ''
              }`}
              aria-pressed={statusFilter === 'inactive'}
              onClick={() =>
                setStatusFilter((current) =>
                  current === 'inactive' ? 'all' : 'inactive'
                )
              }
            >
              ● Deactivated {inactiveCount}
            </button>
          </div>
        </div>
      </section>

      <section className={styles.usersSection}>
        <div className={styles.tableHeader}>
          <strong>{filteredUsers.length} users shown</strong>

          <input
            type="search"
            placeholder="Search name, email or role"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search users"
          />
        </div>

        {error && <p className={styles.error} role="alert">{error}</p>}

        {isLoading ? (
          <p className={styles.message}>Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className={styles.message}>No users found.</p>
        ) : (
          <div className={styles.tableWrapper}>
            <div className={styles.table}>
              <div className={`${styles.row} ${styles.columnHeader}`}>
                <span>Name</span>
                <span>Role</span>
                <span>Status</span>
                <span>Joined</span>
                <span aria-label="Actions" />
              </div>

              {filteredUsers.map((user) => {
                const initials = user.name
                  ? user.name.trim().split(/\s+/).slice(0, 2)
                      .map((part) => part[0]).join('').toUpperCase()
                  : user.email[0].toUpperCase();

                return (
                  <div
                    className={`${styles.row} ${
                      user.role === 'SUPER_ADMIN' ? styles.adminRow : ''
                    }`}
                    key={user.id}
                  >
                    <div className={styles.userInfo}>
                      <div className={styles.avatar}>{initials}</div>
                      <div className={styles.identity}>
                        <strong>{user.name || 'Unnamed user'}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>

                    <span
                      className={`${styles.role} ${
                        user.role === 'SUPER_ADMIN' ? styles.adminRole : ''
                      }`}
                    >
                      {user.role.replace('_', ' ')}
                    </span>

                    <span className={styles.status}>
                      <span className={user.isActive ? styles.activeDot : styles.inactiveDot} />
                      {user.isActive ? 'Active' : 'Deactivated'}
                    </span>

                    <span className={styles.joined}>
                      {new Date(user.createdAt).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>

                    <div className={styles.actions}>
                      {user.isActive ? (
                        <button
                          type="button"
                          onClick={() => handleDeactivate(user)}
                        >
                          Deactivate
                        </button>
                      ) : (
                        <span className={styles.disabledLabel}>Inactive</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}