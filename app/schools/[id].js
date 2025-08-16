import Link from 'next/link';
import { useRouter } from 'next/router';
import { schools } from '../../data/schools';
import { useFavorites } from '../_app';

export default function SchoolDetails() {
  const router = useRouter();
  const { id } = router.query;
  const school = schools.find((s) => String(s.id) === String(id));
  const { addFavorite, favorites, removeFavorite } = useFavorites();

  if (!school) return <p>Loading...</p>;

  const isFav = favorites.some((f) => f.id === school.id);

  return (
    <section>
      <p><Link href="/search">Back to Search</Link></p>
      <h1>{school.name}</h1>
      <p><strong>City:</strong> {school.city}</p>
      <p><strong>Address:</strong> {school.address}</p>
      <p><strong>Courses:</strong> {school.courses.join(', ')}</p>
      <p><strong>Rating:</strong> {school.rating.toFixed(1)}</p>

      {!isFav ? (
        <button onClick={() => addFavorite(school)}>Add to Favorites</button>
      ) : (
        <button onClick={() => removeFavorite(school.id)}>Remove from Favorites</button>
      )}
    </section>
  );
}