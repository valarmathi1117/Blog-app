import { useState } from "react";

const Hero = ({search, setSearch}) => {
  

  const handleSearch = () => {
    console.log("Search:", query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">

      <span className="bg-indigo-100 dark:bg-indigo-900 text-black dark:text-indigo-200 px-4 py-2 rounded-full text-sm font-semibold">
        📚 Latest Stories
      </span>

      <h1 className="text-5xl font-bold text-indigo-600 dark:text-indigo-400 mt-6">
        Discover Inspiring Stories
      </h1>

      <p className="text-gray-500 dark:text-gray-300 text-lg mt-4 max-w-2xl mx-auto">
        Read, explore, and share amazing blogs from creators around the world.
      </p>

      <div className="mt-8 flex justify-center">
        <div className="relative w-full max-w-xl">

          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full px-5 py-3 pr-12 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-indigo-600"
          >
            🔍
          </button>

        </div>
      </div>

    </section>
  );
};

export default Hero;