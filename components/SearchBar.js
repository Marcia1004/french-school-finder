/* components/SearchBar.js */
import styles from '../styles/SearchBar.module.css';

export default function SearchBar({
  query,
  onQueryChange,
  city,
  onCityChange,
  cities,
  sortKey,
  onSortKeyChange,
}) {
  const active = query.length > 0 || city !== 'All';

  return (
    <div className={`${styles.wrapper} ${active ? styles.active : ''}`}>
      <input
        className={styles.input}
        value={query}
        placeholder="Search by name or course"
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <select className={styles.select} value={city} onChange={(e) => onCityChange(e.target.value)}>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select className={styles.select} value={sortKey} onChange={(e) => onSortKeyChange(e.target.value)}>
        <option value="ratingDesc">Top Rated</option>
        <option value="alphaAsc">A – Z</option>
      </select>
    </div>
  );
}