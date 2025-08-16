import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { createContext, useContext, useMemo, useState } from 'react';

// Shared Favorites Context for Phase 2
const FavoritesContext = createContext();
export const useFavorites = () => useContext(FavoritesContext);

export default function MyApp({ Component, pageProps }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (school) => {
    setFavorites((prev) => (prev.some((s) => s.id === school.id) ? prev : [...prev, school]));
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((s) => s.id !== id));
  };

  const value = useMemo(() => ({ favorites, addFavorite, removeFavorite }), [favorites]);

  return (
    <FavoritesContext.Provider value={value}>
      <Navbar />
      <main className="container">
        <Component {...pageProps} />
      </main>
      <Footer />
    </FavoritesContext.Provider>
  );
}