import React, { useState } from "react";
import axios from "axios";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // ✅ Search movies using OMDB API
  const handleSearch = async () => {
    if (!query) return;

    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_KEY}&s=${query}`
      );

      if (res.data.Search) {
        setResults(res.data.Search);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  // ✅ Add to favorites (fixed to match backend schema)
  const addToFavorites = async (movie) => {
    try {
      await axios.post("http://localhost:5000/api/movies/favorites", {
        title: movie.Title,
        year: movie.Year,
        poster: movie.Poster,
      });

      alert(`${movie.Title} added to favorites! ❤️`);
    } catch (error) {
      console.error("Error adding favorite:", error.response?.data || error.message);
      alert("Failed to add favorite ❌");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">🎬 Movie Search</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 mr-2"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Search
      </button>

      {/* Search Results */}
      <ul className="mt-4">
        {results.map((movie) => (
          <li key={movie.imdbID} className="mb-4 flex items-center">
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-16 h-24 object-cover mr-4"
            />
            <span>
              {movie.Title} ({movie.Year})
            </span>
            <button
              onClick={() => addToFavorites(movie)}
              className="ml-4 bg-red-500 text-white px-3 py-1 rounded"
            >
              ❤️ Add to Favorites
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MovieSearch;
