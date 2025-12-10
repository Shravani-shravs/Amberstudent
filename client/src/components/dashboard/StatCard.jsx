import React from "react";

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow hover:shadow-lg transition text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
      <p className="text-blue-600 dark:text-amber-400 text-lg font-semibold">{value}</p>
    </div>
  );
}

export default StatCard;
