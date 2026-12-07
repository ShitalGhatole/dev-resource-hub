import { apiRequest } from './client';
import type {
  AuthResponse,
  CurrentUserResponse,
} from '../types/auth';

export function registerUser(data: {
  name?: string;
  email: string;
  password: string;
}) {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: data,
  });
}

export function loginUser(data: {
  email: string;
  password: string;
}) {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: data,
  });
}

export function getCurrentUser(token: string) {
  return apiRequest<CurrentUserResponse>('/auth/me', { token });
}