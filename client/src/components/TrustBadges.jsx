import React from "react";

function TrustBadges() {
  return (
    <section className="py-16 px-6 bg-white text-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          { icon: "✅", title: "Verified Properties", desc: "100% verified listings you can trust" },
          { icon: "📞", title: "24x7 Assistance", desc: "We’re always a call away" },
          { icon: "💸", title: "Lowest Price Guarantee", desc: "Find a lower price? We’ll match it" },
        ].map((item) => (
          <div key={item.title} className="bg-gray-50 p-6 rounded shadow hover:shadow-lg transition">
            <div className="text-3xl mb-2">{item.icon}</div>
            <h3 className="text-xl font-bold mb-1 text-blue-700">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustBadges;
