import React from "react";

function Offers() {
  return (
    <section className="py-16 px-6 bg-yellow-50 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">🎁 Amber Offers & Rewards</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-amber-500 mb-2">💸 Refer a Friend</h3>
          <p className="text-gray-600">You both get £50 after a successful booking</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-amber-500 mb-2">🎓 AmberScholar 2025</h3>
          <p className="text-gray-600">Win up to $12,000 to study in the UK, US, Canada, or Ireland</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-amber-500 mb-2">🔥 Save with amber+</h3>
          <p className="text-gray-600">Get up to £300 off with 150+ partner discounts</p>
        </div>
      </div>
    </section>
  );
}

export default Offers;
