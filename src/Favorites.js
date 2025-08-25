import React, { useEffect, useState } from "react";
import axios from "axios";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/favorites").then(res => setFavorites(res.data));
  }, []);

  const removeFavorite = async (id) => {
    await axios.delete(`http://localhost:5000/favorites/${id}`);
    setFavorites(favorites.filter(fav => fav._id !== id));
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-bold">My Favorites ⭐</h2>
      <div className="grid grid-cols-3 gap-4 mt-5">
        {favorites.map(movie => (
          <div key={movie._id} className="border p-3">
            <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover" />
            <h3 className="font-semibold">{movie.title} ({movie.year})</h3>
            <button 
              className="bg-red-500 text-white px-3 py-1 mt-2"
              onClick={() => removeFavorite(movie._id)}
            >
              Remove ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
