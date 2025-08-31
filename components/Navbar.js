import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ token, setToken, setIsAdmin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    setToken(null);
    setIsAdmin(false);
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between">
      <h1 className="font-bold text-xl">Crypto Exchange</h1>
      <div>
        {token ? (
          <>
            <Link className="px-3" to="/">Dashboard</Link>
            <Link className="px-3" to="/admin">Admin</Link>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded ml-3">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="px-3" to="/login">Login</Link>
            <Link className="px-3" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
