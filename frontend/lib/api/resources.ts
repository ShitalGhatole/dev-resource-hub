import { Resource, ResourceInput } from '../types/resource';
import { apiRequest } from './client';

export function getResources(search?: string, tag?: string) {
  const params = new URLSearchParams();

  if (search) params.set('search', search);
  if (tag) params.set('tag', tag);

  const query = params.toString();

  return apiRequest<Resource[]>(`/links${query ? `?${query}` : ''}`);
}

export function createResource(data: ResourceInput, token: string) {
  return apiRequest<Resource>('/links', {
    method: 'POST',
    token,
    body: data,
  });
}

export function updateResource(
  id: number,
  data: Partial<ResourceInput>,
  token: string
) {
  return apiRequest<Resource>(`/links/${id}`, {
    method: 'PUT',
    token,
    body: data,
  });
}

export function deleteResource(id: number, token: string) {
  return apiRequest<{ message: string }>(`/links/${id}`, {
    method: 'DELETE',
    token,
  });
}