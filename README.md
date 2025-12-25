# Movie Explorer Capstone Project

A spectacular, responsive movie explorer application that allows users to discover trending movies, search for their favorites, and manage a personalized collection of "Favourites".

## Main Features
- **Dynamic Movie Discovery**: Browse trending/popular movies with a high-end cinematic interface.
- **Advanced Search**: A powerful, centered search experience with glassmorphism effects and real-time results.
- **Detailed Movie Views**: Deep-dive into movie details including ratings, release dates, and overviews.
- **Favourites Management (CRUD)**: Save movies to your personalized list, search through your favourites, and remove them as needed.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views using Flexbox and CSS Grid.
- **Robust State Management**: Built-in loading and error states for a smooth, reliable user experience.

## REST API Used
- **Primary API**: [The Movie Database (TMDB) API](https://developer.themoviedb.org/docs)
  - Used for GET requests (trending list, search results, movie details).
- **Mock API**: [MockAPI.io](https://mockapi.io/)
  - Used for POST (adding to favourites) and DELETE (removing from favourites) operations.

## Tech Stack
- **Frontend**: React (Functional Components, Hooks)
- **Routing**: React Router DOM
- **Bundler**: Vite
- **Styling**: Modern CSS (Variables, Flexbox, Grid, Glassmorphism)
- **Asynchronous JS**: Fetch API with async/await

## How to Run Locally
1. Clone the repository.
2. Navigate to the `movie-app` directory: `cd movie-app`
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Open your browser at `http://localhost:5000`

## Known Limitations
- Favourites are stored via a shared Mock API endpoint for demonstration purposes.
- Currently supports English language only for movie data.

## Project Summary
### Problem Solved
Provides a centralized, visually engaging platform for movie enthusiasts to discover and keep track of films they are interested in.

### Why TMDB & MockAPI?
TMDB offers the most comprehensive and high-quality movie metadata available. MockAPI was chosen to demonstrate full CRUD functionality (Create/Delete) in a persistent environment without the overhead of a full backend.

### Architecture Overview
- **`services/api.js`**: Centralized API logic (Separation of Concerns).
- **`pages/`**: View-level components (Home, Search, Favourites, MovieDetails).
- **`components/`**: Reusable UI elements (Navbar).
- **`index.css`**: Centralized, variable-based styling system.

### Technical Challenges
- **Performance**: Managed through efficient state updates and local search filtering on the favourites page.
- **Responsive UX**: Overcome using CSS Grid and media queries to maintain a "cinematic" feel on small screens.
- **API Reliability**: Implemented comprehensive error boundaries and user feedback messages for failed network requests.
