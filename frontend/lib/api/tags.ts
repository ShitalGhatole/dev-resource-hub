import { apiRequest } from './client';
import type { Tag } from '../types/resource';

export function getTags() {
  return apiRequest<Tag[]>('/tags');
}