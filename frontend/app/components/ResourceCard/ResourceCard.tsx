import type { Resource } from '../../../lib/types/resource';
import styles from './ResourceCard.module.scss';

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const domain = new URL(resource.url).hostname.replace(/^www\./, '');

  // Temporary placeholder values until likes and views are implemented.
  const likes = 12;
  const views = 48;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{resource.title}</h2>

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

      <div className={styles.stats}>
        <span>♡ {likes}</span>
        <span>◉ {views}</span>
      </div>
    </article>
  );
}
