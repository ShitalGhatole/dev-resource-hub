import type { Resource } from '../../../lib/types/resource';
import type { User } from '../../../lib/types/auth';
import ResourceCard from '../ResourceCard/ResourceCard';
import styles from './ResourceList.module.scss';

interface ResourceListProps {
  resources: Resource[];
  user: User | null;
}

export default function ResourceList({ resources, user }: ResourceListProps) {
  if (resources.length === 0) {
    return <p>No resources found.</p>;
  }

  return (
    <div className={styles.resourceList}>
      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          user={user}
        />
      ))}
    </div>
  );
}
