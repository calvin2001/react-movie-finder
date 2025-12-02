import { useCallback, useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const getPopularMovie = useCallback(async () => {
    setLoading(true);
    try {
      const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=ko-KR&page=1`;

      const res = await fetch(url);
      const data = await res.json();
      if (import.meta.env.DEV) {
        console.log(data.results);
      }
      setMovies(data.results);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getPopularMovie();
  }, [getPopularMovie]);

  const searchMovies = useCallback(
    async (query) => {
      if (!query.trim()) {
        getPopularMovie();
        return;
      }
      setLoading(true);
      try {
        const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=ko-KR&page=1`;
        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results);
        if (import.meta.env.DEV) {
          console.log(data.results);
        }
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    },
    [getPopularMovie]
  );

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    searchMovies(searchTerm);
  },[searchMovies, searchTerm]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === "Enter") {
      searchMovies(searchTerm);
    }
  },[searchMovies, searchTerm]);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>영화를 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <>
      <div className="search-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="영화제목을 입력하세요..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={handleSearch}>검색</button>
        </div>
      </div>
      {movies.length === 0 ? (
        <div className="empty-state">
          <h2>검색 결과가 없습니다</h2>
          <p>다른 키워드로 검색해보세요</p>
        </div>
      ) : (
        <>
          <p
            style={{
              color: "white",
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            총 {movies.length}개의 영화
          </p>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Home;
