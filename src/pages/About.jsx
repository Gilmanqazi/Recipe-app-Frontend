import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-600">

      {/* Hero Section */}
      <div className="bg-black py-16 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-100 mb-4">
            About RecipeApp 🍳
          </h1>
          <p className="text-gray-600 text-lg">
            Your personal space to create, manage, and explore delicious recipes
            with ease.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="cooking"
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-100 mb-4">
            Why RecipeApp?
          </h2>
          <p className="text-white mb-4">
            RecipeApp is built to help food lovers organize their favorite
            recipes in one place. Whether you are a beginner or a professional
            chef, our platform makes it easy to store and manage your cooking
            ideas.
          </p>

          <p className="text-white">
            With a simple interface and powerful features, you can quickly add,
            edit, and delete recipes anytime.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-100 mb-10">
            Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📖 Easy Management</h3>
              <p className="text-gray-600">
                Add, edit, and delete recipes in seconds with an intuitive UI.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💾 Persistent Storage</h3>
              <p className="text-gray-600">
                Your recipes are saved locally so you never lose your data.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">⚡ Fast & Responsive</h3>
              <p className="text-gray-600">
                Optimized for speed with a smooth and responsive experience.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Developer Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-100 mb-4">
            Built With ❤️
          </h2>

          <p className="text-gray-200 mb-4">
            This project is created using modern web technologies like React,
            Tailwind CSS, and Context API to deliver a seamless user experience.
          </p>

          <p className="text-gray-300">
            Made by a passionate developer who loves coding and food.
          </p>

        </div>
      </div>

    </div>
  );
};

export default About;