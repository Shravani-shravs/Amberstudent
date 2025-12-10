import React from "react";
import { FiHeart } from "react-icons/fi";

function Saved() {
  return (
    <div className="ml-64 px-8 py-10 min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        <FiHeart /> Saved Properties
      </h1>
      <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
        You haven’t saved any properties yet. Start exploring and bookmark your favorites!
      </p>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 max-w-xl">
        <h2 className="text-xl font-semibold mb-2">✨ Why Save Properties?</h2>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
          <li>Compare locations, prices, and amenities</li>
          <li>Get notified when prices drop</li>
          <li>Quick access during booking</li>
        </ul>
        <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Explore Properties
        </button>
      </div>
    </div>
  );
}

export default Saved;
