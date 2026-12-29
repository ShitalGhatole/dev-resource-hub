'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { CurrentUser } from '../../../lib/types/auth';
import { deactivateUser } from '../../../lib/api/users';
import styles from './ProfileDetails.module.scss';

interface ProfileDetailsProps {
  user: CurrentUser;
}

export default function ProfileDetails({ user }: ProfileDetailsProps) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isDeactivating, setIsDeactivating] = useState(false);

  const initials = user.name
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    : user.email[0].toUpperCase();

  async function handleDeactivate() {
    const confirmed = window.confirm(
      'Are you sure you want to deactivate your account? You will no longer be able to log in.'
    );

    if (!confirmed) return;

    setError('');
    setIsDeactivating(true);

    try {
      await deactivateUser(user.id);
      await fetch('/api/auth/logout', { method: 'POST' });

      router.push('/');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Unable to deactivate account'
      );
      setIsDeactivating(false);
    }
  }

  return (
    <div className={styles.profile}>
      <div className={styles.heading}>
        <div>
          <h1>My Profile</h1>
          <p>Manage your account information and settings.</p>
        </div>
      </div>

      <section className={styles.profileCard}>
        <div className={styles.profileHeader}>
          <div className={styles.avatar} aria-hidden="true">
            {initials}
          </div>

          <div className={styles.identity}>
            <h2>{user.name || 'Welcome!'}</h2>
            <p>{user.email}</p>
            <span className={styles.role}>{user.role.replace('_', ' ')}</span>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.sectionHeading}>
          <h3>Account Information</h3>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span>Name</span>
            <p>{user.name || 'Not provided'}</p>
          </div>

          <div className={styles.infoItem}>
            <span>Email address</span>
            <p>{user.email}</p>
          </div>

          <div className={styles.infoItem}>
            <span>Account role</span>
            <p>{user.role.replace('_', ' ')}</p>
          </div>

          <div className={styles.infoItem}>
            <span>Account status</span>
            <p>
              <span
                className={`${styles.status} ${
                  user.isActive ? styles.active : styles.inactive
                }`}
              >
                {user.isActive ? 'Active' : 'Deactivated'}
              </span>
            </p>
          </div>

          <div className={styles.infoItem}>
            <span>Member since</span>
            <p>{new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </section>

      <section className={styles.dangerZone}>
        <div>
          <h3>Deactivate account</h3>
          <p>
            Deactivating your account will prevent you from logging in.
            Your shared resources will remain available.
          </p>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className={styles.deactivateButton}
          onClick={handleDeactivate}
          disabled={isDeactivating}
        >
          {isDeactivating ? 'Deactivating...' : 'Deactivate Account'}
        </button>
      </section>
    </div>
  );
}