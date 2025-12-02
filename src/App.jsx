import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import MovieDetail from "./pages/MovieDetail";
import { FavoritesProvider } from "./context/FavoritesContext";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <FavoritesProvider>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/favorites" element={<Favorites />}></Route>
        </Routes>
      </div>
    </FavoritesProvider>
  );
}

export default App;
