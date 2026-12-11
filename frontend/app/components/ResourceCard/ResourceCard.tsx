import type { Resource } from '../../../lib/types/resource';
import styles from './ResourceCard.module.scss';
import type { User } from '../../../lib/types/auth';
import ResourceActions from '../ResourceActions/ResourceActions';

interface ResourceCardProps {
  resource: Resource;
  user: User | null;
}

export default function ResourceCard({ resource, user }: ResourceCardProps) {
  const canManage =
    user !== null &&
    (user.id === resource.userId || user.role === 'SUPER_ADMIN');
  
    const domain = new URL(resource.url).hostname.replace(/^www\./, '');

  const createdAt = new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(resource.createdAt));

  // Temporary placeholder values until likes and views are implemented.
  const likes = 12;
  const views = 48;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {resource.title}
          </a>
        </h2>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.domain}
        >
          {domain}
        </a>
      </div>

      {resource.description && (
        <p className={styles.description}>{resource.description}</p>
      )}

      {resource.tags.length > 0 && (
        <ul className={styles.tags}>
          {resource.tags.map((tag) => (
            <li key={tag.id} className={styles.tag}>
              {tag.name}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.metadata}>
        <span>{resource.user.name || 'Unknown author'}</span>
        <span>{createdAt}</span>
      </div>

      <div className={styles.stats}>
        <span>♡ {likes}</span>
        <span>◉ {views}</span>
      </div>

      {canManage && <ResourceActions resourceId={resource.id} />}
    </article>
  );
}
