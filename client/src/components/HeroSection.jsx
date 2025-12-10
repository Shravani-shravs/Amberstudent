import React from "react";

function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-indigo-100 to-blue-50 py-20 px-6 text-center">
      <h1 className="text-5xl font-extrabold text-blue-700 mb-4">🏠 Find Your Home Away From Home</h1>
      <p className="text-lg text-gray-700 mb-6">Book verified student accommodations near top universities worldwide</p>
      <div className="flex justify-center max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Search by City, University or Property"
          className="w-full px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none"
        />
        <button className="bg-blue-600 text-white px-6 py-2 rounded-r-md hover:bg-blue-700 transition">Search</button>
      </div>
    </section>
  );
}

export default HeroSection;
