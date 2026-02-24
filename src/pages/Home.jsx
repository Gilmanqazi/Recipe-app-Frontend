import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-600">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Discover & Share  
            <span className="text-green-600"> Delicious Recipes</span>
          </h1>

          <p className="mt-4 text-gray-900 text-lg">
            Create, manage and explore amazing recipes from around the world.
            Your personal recipe book — simple and powerful.
          </p>

          <div className="mt-6 flex gap-4">
            <Link
              to="/recipes"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Browse Recipes
            </Link>

            <Link
              to="/createRecipe"
              className="bg-black border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg font-semibold transition"
            >
              Create Recipe
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1495521821757-a1efb6729352"
            alt="food"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-100 mb-10">
            Why Use RecipeApp?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🍳 Easy Creation</h3>
              <p className="text-gray-600">
                Quickly add and manage your favorite recipes with a simple form.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📖 Organized</h3>
              <p className="text-gray-600">
                Keep all your recipes organized in one place with categories.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🚀 Fast Access</h3>
              <p className="text-gray-600">
                Access your recipes anytime with instant loading and storage.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;