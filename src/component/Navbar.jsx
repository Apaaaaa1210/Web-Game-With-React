import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <h2 className="judul">Game station</h2>
      <Link to="/">Home</Link>
      <Link to="/Game">Game</Link>
      <Link to="/News">News</Link>
      <Link to="/Contact">Contact</Link>
    </nav>
  );
};
export default Navbar;
