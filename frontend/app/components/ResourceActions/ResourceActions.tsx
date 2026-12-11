'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteResource } from '../../../lib/api/resources';

interface ResourceActionsProps {
  resourceId: number;
}

export default function ResourceActions({
  resourceId,
}: ResourceActionsProps) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this resource?')) {
      return;
    }

    setError('');
    setIsDeleting(true);

    try {
      await deleteResource(resourceId);
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Unable to delete resource'
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={() => router.push(`/edit-resource/${resourceId}`)}>
        Edit
      </button>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
