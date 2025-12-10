import React from "react";

function StatsSection() {
  return (
    <section className="py-16 px-6 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">🌍 Trusted by Students Worldwide</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div>
          <h3 className="text-2xl font-bold text-indigo-600 mb-2">🛏️ 1M+ Beds</h3>
          <p className="text-gray-600">Choose from a massive inventory of student rooms</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-indigo-600 mb-2">🎓 800+ Universities</h3>
          <p className="text-gray-600">Find homes near top-ranked institutions</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-indigo-600 mb-2">🌆 250+ Cities</h3>
          <p className="text-gray-600">We operate in major cities around the world</p>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
