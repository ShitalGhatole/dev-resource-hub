import { apiRequest } from './client';

export function deactivateUser(id: number, token: string) {
  return apiRequest<{ message: string }>(`/users/${id}`, {
    method: 'DELETE',
    token,
  });
}