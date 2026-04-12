import { useEffect, useState } from "react";
import { isAuthenticated, logout } from "../utils/auth";

function Navbar({ isLoggedIn, onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  return (
    <nav className="navbar">
      <h2> Movie App</h2>

      {isLoggedIn && (
        <button onClick={onLogout}>Logout</button>
      )}
    </nav>
  );
}

export default Navbar;