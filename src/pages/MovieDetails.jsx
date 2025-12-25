import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails, addFavorite } from "../services/api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleAddFavorite = async () => {
    try {
      setAdding(true);
      await addFavorite({
        title: movie.title,
        movieId: movie.id,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
      });
      alert("Added to favourites!");
    } catch {
      alert("Failed to add to favourites");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="loading-spinner">Loading movie details...</div>;
  if (error) return <div className="container"><div className="error-message">{error}</div></div>;
  if (!movie) return <div className="container">No movie found.</div>;

  return (
    <div className="container">
      <div className="details-container">
        <div>
          <img
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'}
            alt={movie.title}
            style={{ width: "100%", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
          />
        </div>
        <div>
          <h1>{movie.title}</h1>
          <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: '20px' }}>
            Release Date: {movie.release_date} • Rating: {movie.vote_average}
          </p>
          <div style={{ marginBottom: '30px' }}>
            <h2>Overview</h2>
            <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{movie.overview}</p>
          </div>
          
          <button 
            onClick={handleAddFavorite} 
            disabled={adding}
            className="btn btn-primary"
            style={{ padding: '12px 24px', fontSize: '1.1rem' }}
          >
            {adding ? "Adding..." : "Add to Favourites"}
          </button>
        </div>
      </div>
    </div>
  );
}
