import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFavorites, deleteFavorite } from "../services/api";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFavorites = async () => {
      setLoading(true);
      try {
        const data = await getFavorites();
        setFavorites(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Failed to load favourites.");
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this from favourites?")) return;
    try {
      await deleteFavorite(id);
      setFavorites(favorites.filter((fav) => fav.id !== id));
    } catch (err) {
      alert("Failed to delete favourite.");
    }
  };

  const filteredFavorites = favorites.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>My Favourite Movies</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search favourites..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {loading && <div className="loading-spinner">Loading favourites...</div>}
      {error && <div className="error-message">{error}</div>}
      
      {!loading && favorites.length === 0 && (
        <p style={{ textAlign: 'center', padding: '40px' }}>No favourites added yet. Go find some movies!</p>
      )}

      <div className="movie-grid">
        {filteredFavorites.map((movie) => (
          <div key={movie.id} className="movie-card">
            <Link to={`/movie/${movie.movieId}`}>
              <img
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.title}
              />
            </Link>
            <div className="movie-card-content">
              <h3>{movie.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '12px' }}>
                Rating: {movie.vote_average}
              </p>
              <button 
                onClick={() => handleDelete(movie.id)}
                className="btn btn-danger"
                style={{ width: '100%' }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {!loading && favorites.length > 0 && filteredFavorites.length === 0 && (
        <p style={{ textAlign: 'center' }}>No favourites match your search.</p>
      )}
    </div>
  );
}
