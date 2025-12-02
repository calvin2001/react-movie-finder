import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(
          `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ko-KR`
        );
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>영화 정보를 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!movie) {
    return <div className="error">영화 정보를 찾을 수 없습니다.</div>;
  }

  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
    : null;

  return (
    <div className="detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← 뒤로가기
      </button>

      <div className="detail-content">
        <div
          className="detail-header"
          style={{
            backgroundImage: backdropUrl ? `url(${backdropUrl})` : "none",
            backgroundColor: backdropUrl ? "transparent" : "#667eea",
          }}
        >
          <div className="detail-overlay"></div>
          <div className="detail-header-content">
            <h1 className="detail-title">{movie.title}</h1>
            {movie.tagline && (
              <p className="detail-tagline">"{movie.tagline}"</p>
            )}

            <div className="detail-meta">
              <span>⭐ {movie.vote_average.toFixed(1)}</span>
              <span>📅 {movie.release_date}</span>
              <span>⏱️ {movie.runtime}분</span>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-section">
            <h2>📖 줄거리</h2>
            <p className="detail-overview">
              {movie.overview || "줄거리 정보가 없습니다."}
            </p>
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="detail-section">
              <h2>🎭 장르</h2>
              <div className="genres-list">
                {movie.genres.map((genre) => (
                  <span key={genre.id} className="genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="detail-section">
            <h2>ℹ️ 추가 정보</h2>
            <div className="detail-info-grid">
              <div className="info-item">
                <div className="info-label">개봉일</div>
                <div className="info-value">{movie.release_date}</div>
              </div>
              <div className="info-item">
                <div className="info-label">상영시간</div>
                <div className="info-value">{movie.runtime}분</div>
              </div>
              <div className="info-item">
                <div className="info-label">평점</div>
                <div className="info-value">
                  ⭐ {movie.vote_average.toFixed(1)} / 10
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">투표 수</div>
                <div className="info-value">
                  {movie.vote_count.toLocaleString()}명
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MovieDetail;
