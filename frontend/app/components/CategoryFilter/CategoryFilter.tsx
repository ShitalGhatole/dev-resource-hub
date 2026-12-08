
import Link from 'next/link';
import type { Tag } from '../../../lib/types/resource';
import styles from './CategoryFilter.module.scss';

interface CategoryFilterProps {
  tags: Tag[];
  selectedTag?: string;
}

export default function CategoryFilter({
  tags,
  selectedTag,
}: CategoryFilterProps) {
  return (
    <nav aria-label="Filter resources by category" className={styles.filters}>
      <Link
        href="/"
        aria-current={!selectedTag ? 'page' : undefined}
      >
        All
      </Link>

      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/?tag=${encodeURIComponent(tag.name)}`}
          aria-current={selectedTag === tag.name ? 'page' : undefined}
        >
          {tag.name}
        </Link>
      ))}
    </nav>
  );
}
