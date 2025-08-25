import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MovieSearch from "./MovieSearch";
import Favorites from "./Favorites";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-900 text-white flex justify-between">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MovieSearch />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;
