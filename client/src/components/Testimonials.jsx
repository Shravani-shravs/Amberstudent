import React from "react";

const testimonials = [
  { name: "Tushar", university: "Cardiff University", quote: "Amber helped me find a great place with international guarantor support!" },
  { name: "Sasha", university: "Newcastle University", quote: "Amber’s response time was amazing and super helpful." },
  { name: "Divya", university: "University of Liverpool", quote: "The agent followed up and found me a great place!" },
];

function Testimonials() {
  return (
    <section className="py-16 px-6 bg-white text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">💬 What Students Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-gray-50 p-6 rounded shadow hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">“{t.quote}”</p>
            <h4 className="font-bold text-gray-800">{t.name}</h4>
            <p className="text-sm text-gray-500">{t.university}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
