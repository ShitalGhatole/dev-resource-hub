import type { Resource, ResourceInput } from '../types/resource';
import { apiRequest } from './client';

export function getResources(search?: string, tag?: string) {
  const params = new URLSearchParams();

  if (search) params.set('search', search);
  if (tag) params.set('tag', tag);

  const query = params.toString();

  return apiRequest<Resource[]>(`/links${query ? `?${query}` : ''}`);
}

export function createResource(data: ResourceInput) {
  return fetch('/api/links', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(async (response) => {
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    return result as Resource;
  });
}

export function updateResource(id: number, data: Partial<ResourceInput>) {
  return fetch(`/api/links/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(async (response) => {
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    return result as Resource;
  });
}

export function deleteResource(id: number) {
  return fetch(`/api/links/${id}`, {
    method: 'DELETE',
  }).then(async (response) => {
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    return result as { message: string };
  });
}
