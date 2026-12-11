'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { deactivateUser, getUsers } from '../../../lib/api/users';
import type { CurrentUser } from '../../../lib/types/auth';

export default function UserManagement() {
  const router = useRouter();
  const [users, setUsers] = useState<CurrentUser[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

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

  if (isLoading) return <p>Loading users...</p>;

  return (
    <div>
      <h1>User Management</h1>

      {error && <p role="alert">{error}</p>}

      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name || 'Unnamed user'}</p>
          <p>{user.email}</p>
          <p>{user.role}</p>
          <p>{user.isActive ? 'Active' : 'Deactivated'}</p>

          {user.isActive && (
            <button type="button" onClick={() => handleDeactivate(user)}>
              Deactivate
            </button>
          )}
        </div>
      ))}
    </div>
  );
}