import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const { data, setData } = useContext(recipecontext);
  const navigate = useNavigate();
  const params = useParams();

  const recipe = data.find((e) => params.id == e.id);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (recipe) reset(recipe);
  }, [recipe]);

  const submitHandler = (formData) => {
    const index = data.findIndex((e) => params.id == e.id);

    const copydata = [...data];

    copydata[index] = {
      ...copydata[index],
      ...formData,
    };

    setData(copydata);
    toast.success("Recipe updated");
  };

  const DeleteHandler = () => {
    const filterdata = data.filter((r) => r.id != params.id);
    setData(filterdata);
    toast.success("Recipe deleted!");
    navigate("/recipes");
  };

  if (!recipe) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-600 p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* LEFT — Recipe Preview */}
        <div className="bg-black rounded-2xl shadow-lg overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-64 object-cover"
          />

          <div className="p-6 space-y-3">
            <h1 className="text-2xl font-bold text-white">
              {recipe.title}
            </h1>

            <p className="text-white">👨‍🍳 {recipe.chef}</p>

            <p className="text-sm text-white">
              {recipe.description}
            </p>

            <div>
              <span className="inline-block bg-green-600 text-green-200 px-3 py-1 rounded-full text-xs font-semibold">
                {recipe.categories}
              </span>

              <span className="inline-block text-green-200 px-3 py-1 rounded-full text-xs font-semibold">
                {recipe.ingredients}
              </span>

              <span className="inline-block text-green-200 px-3 py-1 rounded-full text-xs font-semibold">
                {recipe.instructions}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — Edit Form */}
        <div className="bg-black rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-5 text-white">
            ✏️ Edit Recipe
          </h2>

          <form
            onSubmit={handleSubmit(submitHandler)}
            className="space-y-4"
          >
            <input
              {...register("image")}
              type="url"
              placeholder="Image URL"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              {...register("title")}
              type="text"
              placeholder="Title"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              {...register("chef")}
              type="text"
              placeholder="Chef"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <textarea
              {...register("description")}
              placeholder="Description"
              rows={3}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <textarea
              {...register("ingredients")}
              placeholder="Ingredients"
              rows={2}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <textarea
              {...register("instructions")}
              placeholder="Instructions"
              rows={3}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />

            <select
              {...register("categories")}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option value="">Select Category</option>
              <option value="veg">Veg</option>
              <option value="non-veg">Non-Veg</option>
              <option value="egg">Eggitarian</option>
            </select>

            <div className="flex gap-4 pt-2">
              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition">
                Update
              </button>

              <button
                type="button"
                onClick={DeleteHandler}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition"
              >
                Delete
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default SingleRecipe;