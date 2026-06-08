import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="matka-nav text-center">
      {/* यहाँ "/" की जगह "/live" या "/camera" रखें */}
      <Link to="/live">📷 LIVE CAMERA</Link>

      <Link to="/">🏠 HOME</Link>

      <Link to="/single">🎲 SINGLE</Link>

      <Link to="/jodi">🎯 JODI</Link>

      <Link to="/single-patti">🔢 SINGLE PATTI</Link>

      <Link to="/double-patti">🔷 DOUBLE PATTI</Link>

      <Link to="/triple-patti">⭐ TRIPLE PATTI</Link>

      <Link to="/half-sangam">🌊 HALF SANGAM</Link>

      <Link to="/full-sangam">🔱 FULL SANGAM</Link>
    </nav>
  );
}

export default Navbar;