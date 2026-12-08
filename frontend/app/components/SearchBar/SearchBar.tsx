import styles from './SearchBar.module.scss';

interface SearchBarProps {
  defaultValue?: string;
}

export default function SearchBar({
  defaultValue = '',
}: SearchBarProps) {
  return (
    <form className={styles.searchForm} action="/" method="GET">
      <label htmlFor="resource-search">
        Search resources
      </label>

      <input
        id="resource-search"
        type="search"
        name="search"
        placeholder="Search resources..."
        defaultValue={defaultValue}
        className={styles.searchInput}
      />

      <button type="submit" className={styles.searchButton}>
        Search
      </button>
    </form>
  );
}
