import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateRecipe = () => {
  const navigate = useNavigate();
  const { data, setData } = useContext(recipecontext);

  const { register, handleSubmit, reset } = useForm();

  const submitHandler = (recipe) => {
    if (!recipe.title || !recipe.description || !recipe.image) {
      return toast.error("Please fill the required fields");
    }

    recipe.id = nanoid();
    setData([...data, recipe]);

    toast.success("New recipe created!");
    reset();
    navigate("/recipes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-5">
      <div className="w-full max-w-2xl bg-black shadow-xl rounded-2xl p-8">
        
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          🍳 Create New Recipe
        </h1>

        <form onSubmit={handleSubmit(submitHandler)} className="space-y-5">

          <input
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("image")}
            type="url"
            placeholder="Image URL"
          />

          <input
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("title")}
            type="text"
            placeholder="Recipe Title"
          />

          <input
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("chef")}
            type="text"
            placeholder="Chef Name"
          />

          <textarea
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("description")}
            placeholder="Description"
            rows={3}
          ></textarea>

          <textarea
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("ingredients")}
            placeholder="Ingredients (comma separated)"
            rows={2}
          ></textarea>

          <textarea
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("instructions")}
            placeholder="Instructions (comma separated)"
            rows={3}
          ></textarea>

          <select
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            {...register("categories")}
          >
            <option value="">Select Category</option>
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
            <option value="egg">Eggitarian</option>
          </select>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition">
            Save Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRecipe;