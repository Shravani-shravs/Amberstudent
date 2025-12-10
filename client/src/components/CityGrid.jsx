import React from "react";

const cities = [
  { name: "London", img: "https://images.unsplash.com/photo-1565372910283-1573b4f9f1c7?auto=format&fit=crop&w=600&q=80" },
  { name: "New York", img: "https://images.unsplash.com/photo-1549921296-3a4b6b3c8f3b?auto=format&fit=crop&w=600&q=80" },
  { name: "Sydney", img: "https://images.unsplash.com/photo-1506973035872-a4f23f3d4a3c?auto=format&fit=crop&w=600&q=80" },
  { name: "Toronto", img: "https://images.unsplash.com/photo-1590608897129-79e3d1f7f3b6?auto=format&fit=crop&w=600&q=80" },
];

function CityGrid() {
  return (
    <section className="py-16 px-6 bg-white text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">📍 Popular Cities Across the Globe</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {cities.map((city) => (
          <div key={city.name} className="bg-gray-50 rounded-lg shadow hover:shadow-xl transition p-4">
            <img src={city.img} alt={city.name} className="rounded mb-4 h-40 w-full object-cover" />
            <h3 className="text-lg font-bold text-gray-800">{city.name}</h3>
            <p className="text-sm text-blue-600 mt-1 hover:underline cursor-pointer">Explore properties →</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CityGrid;
