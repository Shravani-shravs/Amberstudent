import React from "react";
import StatCard from "../../components/dashboard/StatCard";
import PropertyCard from "../../components/dashboard/PropertyCard";

const savedProperties = [
  { id: 1, name: "AXO Waterloo", city: "London", price: "₹12,000/month" },
  { id: 2, name: "Moonraker Point", city: "London", price: "₹12,000/month" },
  { id: 3, name: "Brooke Hall", city: "London", price: "₹12,000/month" },
];

function Dashboard() {
  return (
    <div className="ml-64 px-8 py-10 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 min-h-screen text-gray-800 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-2">👋 Welcome back, Putta!</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Your housing journey is in motion.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard title="Bookings" value="2" icon="📦" />
        <StatCard title="Saved Properties" value="5" icon="🏘️" />
        <StatCard title="Messages" value="3" icon="💬" />
      </div>

      <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-amber-400">📌 Your Saved Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {savedProperties.map((prop) => (
          <PropertyCard key={prop.id} {...prop} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
