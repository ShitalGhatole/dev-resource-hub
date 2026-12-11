'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { CurrentUser } from '../../../lib/types/auth';
import { deactivateUser } from '../../../lib/api/users';

interface ProfileDetailsProps {
  user: CurrentUser;
}

export default function ProfileDetails({ user }: ProfileDetailsProps) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isDeactivating, setIsDeactivating] = useState(false);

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
        error instanceof Error ? error.message : 'Unable to deactivate account'
      );
      setIsDeactivating(false);
    }
  }

  return (
    <div>
      <h1>My Profile</h1>

      <p>Name: {user.name || 'Not provided'}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Account status: {user.isActive ? 'Active' : 'Deactivated'}</p>
      <p>
        Joined: {new Date(user.createdAt).toLocaleDateString()}
      </p>

      {error && <p role="alert">{error}</p>}

      <button
        type="button"
        onClick={handleDeactivate}
        disabled={isDeactivating}
      >
        {isDeactivating ? 'Deactivating...' : 'Deactivate My Account'}
      </button>
    </div>
  );
}