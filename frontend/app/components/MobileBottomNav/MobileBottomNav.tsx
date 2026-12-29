'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Tag } from '../../../lib/types/resource';
import CategoryFilter from '../CategoryFilter/CategoryFilter';
import styles from './MobileBottomNav.module.scss';

interface MobileBottomNavProps {
  tags: Tag[];
  selectedTag?: string;
}

export default function MobileBottomNav({
  tags,
  selectedTag,
}: MobileBottomNavProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <>
      {isFilterOpen && (
        <div
          className={styles.filterOverlay}
          onClick={() => setIsFilterOpen(false)}
        >
          <section
            id="mobile-filter-panel"
            className={styles.filterPanel}
            onClick={(event) => event.stopPropagation()}
            aria-label="Filter resources"
          >
            <div className={styles.filterHeader}>
              <h2>Filter by category</h2>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                aria-label="Close filters"
              >
                ×
              </button>
            </div>

            <CategoryFilter tags={tags} selectedTag={selectedTag} />
          </section>
        </div>
      )}

      <nav className={styles.bottomNav} aria-label="Mobile navigation">
        <button
          type="button"
          className={styles.navItem}
          onClick={() => setIsFilterOpen((prev) => !prev)}
          aria-expanded={isFilterOpen}
          aria-controls="mobile-filter-panel"
        >
          <span aria-hidden="true">☷</span>
          <span>Filter</span>
        </button>

        <Link
          href="/add-resource"
          className={styles.addButton}
          aria-label="Add resource"
        >
          +
        </Link>

        <Link href="/profile" className={styles.navItem}>
          <span aria-hidden="true">◉</span>
          <span>Profile</span>
        </Link>
      </nav>
    </>
  );
}