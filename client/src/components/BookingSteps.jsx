import React from "react";

function BookingSteps() {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-white via-indigo-50 to-white text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">🪄 Book Your Place in 3 Easy Steps</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div>
          <h3 className="text-xl font-bold text-indigo-600 mb-2">1️⃣ Discover and Finalise</h3>
          <p className="text-gray-600">Choose from verified student home listings</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-indigo-600 mb-2">2️⃣ Get your paperwork done</h3>
          <p className="text-gray-600">Paperwork’s on us, no need to fuss</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-indigo-600 mb-2">3️⃣ Accommodation Booked!</h3>
          <p className="text-gray-600">Relax, pack your bags, and start your new chapter</p>
        </div>
      </div>
    </section>
  );
}

export default BookingSteps;
