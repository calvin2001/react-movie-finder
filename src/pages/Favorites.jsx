import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);
  return (
    <div className="favorites-container">
      <header className="favorites-header">
        <h1>❤️ 내가 좋아하는 영화</h1>
        <p>{favorites.length}개의 영화</p>
      </header>
      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <h2>아직 즐겨찾기한 영화가 없어요</h2>
          <p>마음에 드는 영화에 ❤️를 눌러보세요!</p>
          <Link to="/">영화 검색하러 가기 →</Link>
        </div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => {
            return (<MovieCard movie={movie} key={movie.id} />);
          })}
        </div>
      )}
    </div>
  );
}

export default Favorites;
