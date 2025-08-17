"use client";
import { createContext, useContext, useState, useMemo } from "react";

const FavoritesContext = createContext();
export const useFavorites = () => useContext(FavoritesContext);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (school) => {
    setFavorites((prev) =>
      prev.some((s) => s.id === school.id) ? prev : [...prev, school]
    );
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((s) => s.id !== id));
  };

  const value = useMemo(
    () => ({ favorites, addFavorite, removeFavorite }),
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
