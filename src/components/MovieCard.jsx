import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const { title, poster_path, vote_average, release_date } = movie;

  const year = release_date ? release_date.split("-")[0] : "미정";
  const posterUrl = poster_path ? `${IMAGE_BASE_URL}${poster_path}` : null;

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(movie);
  };

  const favorite = isFavorite(movie.id);

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      style={{ cursor: "pointer" }}
    >
      <button
        className={`favorite-button ${favorite ? "active" : ""}`}
        onClick={handleFavoriteClick}
        aria-label="즐겨찾기"
      >
        <span className="heart-icon">{favorite ? "❤️" : "🤍"}</span>
      </button>
      {posterUrl ? (
        <img src={posterUrl} alt={title} />
      ) : (
        <div className="no-poster">
          🎬
          <br />
          No Image
        </div>
      )}
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <div className="movie-meta">
          <span className="movie-rating">⭐ {vote_average.toFixed(1)}</span>
        </div>
        <span className="movie-year">{year}</span>
      </div>
    </div>
  );
}

export default React.memo(MovieCard);
