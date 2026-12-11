import type { CurrentUser } from '../types/auth';

export async function getUsers() {
  const response = await fetch('/api/users', {
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Unable to fetch users');
  }

  return data as { users: CurrentUser[] };
}

export async function deactivateUser(id: number) {
  const response = await fetch(`/api/users/${id}`, {
    method: 'DELETE',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Unable to deactivate user');
  }

  return data as { message: string };
}