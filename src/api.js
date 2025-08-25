import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // backend URL
});

// Get all favorites
export const getFavorites = () => API.get("/favorites");

// Add a favorite
export const addFavorite = (movie) => API.post("/favorites", movie);

// Delete a favorite
export const deleteFavorite = (id) => API.delete(`/favorites/${id}`);
