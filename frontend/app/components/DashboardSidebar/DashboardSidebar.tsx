import Link from 'next/link';
import type { Tag } from '../../../lib/types/resource';
import styles from './DashboardSidebar.module.scss';

interface DashboardSidebarProps {
  tags: Tag[];
  selectedTag?: string;
}

export default function DashboardSidebar({
  tags,
  selectedTag,
}: DashboardSidebarProps) {
  return (
    <div className={styles.sidebar}>
      <nav aria-label="Resource categories">
        <h2 className={styles.heading}>Categories</h2>

        <ul className={styles.categoryList}>
          <li>
            <Link
              href="/"
              className={`${styles.categoryLink} ${
                !selectedTag ? styles.active : ''
              }`}
              aria-current={!selectedTag ? 'page' : undefined}
            >
              All Resources
            </Link>
          </li>

          {tags.map((tag) => (
            <li key={tag.id}>
              <Link
                href={`/?tag=${encodeURIComponent(tag.name)}`}
                className={`${styles.categoryLink} ${
                  selectedTag === tag.name ? styles.active : ''
                }`}
                aria-current={
                  selectedTag === tag.name ? 'page' : undefined
                }
              >
                {tag.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
