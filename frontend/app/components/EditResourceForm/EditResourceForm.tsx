'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { updateResource } from '../../../lib/api/resources';
import type { Resource } from '../../../lib/types/resource';

interface EditResourceFormProps {
  resource: Resource;
}

export default function EditResourceForm({
  resource,
}: EditResourceFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(resource.title);
  const [url, setUrl] = useState(resource.url);
  const [description, setDescription] = useState(resource.description ?? '');
  const [tags, setTags] = useState(
    resource.tags.map((tag) => tag.name).join(', ')
  );
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await updateResource(resource.id, {
        title,
        url,
        description,
        tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      });

      router.push('/');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Unable to update resource'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <h1>Edit Resource</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="url">URL</label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="tags">Tags</label>
          <input
            id="tags"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="react, javascript, frontend"
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Update Resource'}
        </button>
      </form>
    </div>
  );
}