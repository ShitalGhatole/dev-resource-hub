import type { Resource } from '../../../lib/types/resource';
import ResourceCard from '../ResourceCard/ResourceCard';

interface ResourceListProps {
  resources: Resource[];
}

export default function ResourceList({ resources }: ResourceListProps) {
  if (resources.length === 0) {
    return (
      <p>
        No resources found.
      </p>
    );
  }

  return (
    <div>
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </div>
  );
}
