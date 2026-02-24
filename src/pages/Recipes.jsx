import React, { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Recipe = () => {
  const { data } = useContext(recipecontext);

  return (
    <div className="min-h-screen bg-gray-700 p-6">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        🍽️ All Recipes
      </h1>

      {data.length > 0 ? (
        <div className="grid gap-6 
                        sm:grid-cols-2 
                        md:grid-cols-3 
                        lg:grid-cols-4">
          {data.map((e) => (
            <RecipeCard key={e.id} e={e} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
          <h2 className="text-2xl font-semibold mb-2">
            No Recipes Found
          </h2>
          <p className="text-sm">
            Start by creating a new recipe 🍳
          </p>
        </div>
      )}
    </div>
  );
};

export default Recipe;