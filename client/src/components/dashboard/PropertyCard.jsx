import React from "react";

function PropertyCard({ name, city, price }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:shadow-lg transition">
      <div className="h-40 bg-gray-200 dark:bg-gray-700 rounded mb-4 flex items-center justify-center text-gray-500 text-sm">
        Property Image
      </div>
      <h4 className="text-lg font-bold text-gray-800 dark:text-white">{name}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-300">{city}</p>
      <p className="text-blue-600 dark:text-amber-400 font-semibold">{price}</p>
      <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        View Details
      </button>
    </div>
  );
}

export default PropertyCard;
