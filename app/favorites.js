import SchoolList from '../components/SchoolList';
import { useFavorites } from './_app';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section>
      <h1>Favorites</h1>
      {favorites.length === 0 ? (
        <p>No favorites yet. Use the Search page to add schools.</p>
      ) : (
        <SchoolList schools={favorites} inFavorites />
      )}
    </section>
  );