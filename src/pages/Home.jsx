import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchMovies = async (pageNum, query = "") => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPopularMovies(pageNum, query);
      if (data.length === 0) setHasMore(false);
      else setMovies((prev) => (pageNum === 1 ? data : [...prev, ...data]));
    } catch (err) {
      setError("Failed to load movies. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(page, searchTerm);
  }, [page, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
    setHasMore(true);
  };

  return (
    <div style={{ paddingBottom: '40px' }}>
      <header className="hero">
        <div className="hero-content container">
          <h1>Discover Your Next Story</h1>
          <div className="search-container" style={{ display: 'flex', justifyContent: 'center' }}>
            <input
              type="text"
              placeholder="Search millions of movies..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
          </div>
        </div>
      </header>

      <div className="container">
        <h2 style={{ marginBottom: '24px', fontSize: '1.8rem' }}>
          {searchTerm ? `Search Results for "${searchTerm}"` : "Trending Movies"}
        </h2>

        {error && <div className="error-message">{error}</div>}

        <div className="movie-grid">
          {movies.map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              key={movie.id}
              className="movie-card"
            >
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

        {loading && <div className="loading-spinner">Loading movies...</div>}

        {hasMore && !loading && movies.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="btn btn-primary"
            >
              Load More
            </button>
          </div>
        )}

        {!hasMore && movies.length > 0 && <p style={{ textAlign: 'center', color: '#64748b' }}>No more movies to load.</p>}
        {!loading && movies.length === 0 && <p style={{ textAlign: 'center' }}>No movies found matching "{searchTerm}"</p>}
      </div>
    </div>
  );
}
