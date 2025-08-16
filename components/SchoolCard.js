import Link from 'next/link';
import styles from '../styles/SchoolCard.module.css';
import { useFavorites } from '../pages/_app';

export default function SchoolCard({ school }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const isFav = favorites.some((f) => f.id === school.id);

  return (
    <article className={`${styles.card} ${isFav ? styles.fav : ''}`}>
      <header className={styles.header}>
        <h3 className={styles.name}>
          <Link href={`/schools/${school.id}`}>{school.name}</Link>
        </h3>
        <span className={styles.rating}>{school.rating.toFixed(1)}</span>
      </header>
      <p className={styles.city}>{school.city}</p>
      <p className={styles.courses}>
        <strong>Courses:</strong> {school.courses.join(', ')}
      </p>
      <div className={styles.actions}>
        {!isFav ? (
          <button onClick={() => addFavorite(school)}>Add to Favorites</button>
        ) : (
          <button onClick={() => removeFavorite(school.id)}>Remove</button>
        )}
        <Link className={styles.details} href={`/schools/${school.id}`}>
          Details
        </Link>
      </div>
    </article>
  );
}