import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition font-medium ${
      isActive
        ? "bg-green-600 text-white"
        : "text-gray-700 hover:bg-green-100"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600">
          🍳 RecipeApp
        </h1>

        {/* Links */}
        <div className="flex gap-3">
          <NavLink className={linkClass} to="/">
            Home
          </NavLink>

          <NavLink className={linkClass} to="/recipes">
            Recipes
          </NavLink>

          <NavLink className={linkClass} to="/about">
            About
          </NavLink>

          <NavLink className={linkClass} to="/createRecipe">
            Create
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;