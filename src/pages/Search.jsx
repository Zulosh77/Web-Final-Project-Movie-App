import { useState } from "react";
import { API_KEY, BASE_URL } from "../config";
import { Link } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );
    const data = await res.json();
    setResults(data.results || []);
  };

  return (
    <div style={{ paddingBottom: '40px' }}>
      <header className="hero">
        <div className="hero-content container">
          <h1>Find Your Favorite Movies</h1>
          <form onSubmit={handleSearch} className="search-container">
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </form>
        </div>
      </header>

      <div className="container">
        <div className="movie-grid">
          {results.map(movie => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
              <img
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.title}
              />
              <div className="movie-card-content">
                <h3>{movie.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                  Rating: {movie.vote_average}
                </p>
              </div>
            </Link>
          ))}
        </div>
        {results.length === 0 && query && (
          <p style={{ textAlign: 'center', marginTop: '40px', color: '#64748b' }}>No movies found for "{query}"</p>
        )}
      </div>
    </div>
  );
}
