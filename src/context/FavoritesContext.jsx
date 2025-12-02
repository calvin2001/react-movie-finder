import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    if (!saved) return [];
    try {
      const loaded = JSON.parse(saved);
      return Array.isArray(loaded) ? loaded : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (movieId) => {
      return favorites.some((movie) => movie.id === movieId);
    },
    [favorites]
  );

  const addFavorite = useCallback(
    (movie) => {
      if (isFavorite(movie.id)) return;
      setFavorites([...favorites, movie]);
    },
    [isFavorite, favorites]
  );

  const removeFavorite = useCallback(
    (movieId) => {
      const filtered = favorites.filter((movie) => movie.id !== movieId);
      setFavorites(filtered);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    (movie) => {
      if (isFavorite(movie.id)) {
        removeFavorite(movie.id);
      } else {
        addFavorite(movie);
      }
    },
    [isFavorite, removeFavorite, addFavorite]
  );

  const value = useMemo(
    () => ({
      favorites,
      addFavorite,
      removeFavorite,
      isFavorite,
      toggleFavorite,
    }),
    [favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
