// src/services/api.js
import { API_KEY, BASE_URL } from "../config";

// TMDB: Get popular movies or search movies with page support
export const getPopularMovies = async (page = 1, query = "") => {
  let url = "";
  if (query) {
    // Search endpoint if a query is provided
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
      query
    )}&page=${page}`;
  } else {
    // Otherwise, get popular movies
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Network response was not ok");
  const data = await res.json();
  return data.results; // return only the array of movies
};

// TMDB: Get movie details
export const getMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error("Network response was not ok");
  const data = await res.json();
  return data;
};

// Mock API: Favorites
export const FAVORITES_URL = "https://694b8d1d26e8707720686951.mockapi.io/api/v1/favourites";

// Add favorite movie
export const addFavorite = async (movie) => {
  const res = await fetch(FAVORITES_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  return await res.json();
};

// Get all favorite movies (safe check to prevent errors)
export const getFavorites = async () => {
  try {
    const res = await fetch(FAVORITES_URL);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return [];
  }
};

// Delete a favorite movie
export const deleteFavorite = async (id) => {
  const res = await fetch(`${FAVORITES_URL}/${id}`, {
    method: "DELETE",
  });
  return await res.json();
};
