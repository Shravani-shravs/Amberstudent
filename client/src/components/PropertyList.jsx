import React from "react";

const properties = [
  { name: "AXO Waterloo", price: "£200/week", rating: "5.0", reviews: 8 , image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
  { name: "Moonraker Point", price: "£265/week", rating: "5.0", reviews: 8, image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be" },
  { name: "Brooke Hall", price: "£240/week", rating: "4.8", reviews: 5, image: "https://images.unsplash.com/photo-1599423300746-b62533397364",
 },
];

function PropertyList() {
  return (
    <section className="py-16 px-6 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">🏘️ Featured Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {properties.map((prop) => (
          <div key={prop.name} className="bg-white rounded-lg shadow hover:shadow-xl transition p-6 text-left">
            <div className="h-40 bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-500 text-sm">
              {prop.name} Image
            </div>
            <h4 className="text-lg font-bold text-gray-800">{prop.name}</h4>
            <p className="text-blue-600 font-semibold">{prop.price}</p>
            <p className="text-sm text-gray-600">⭐ {prop.rating} ({prop.reviews} reviews)</p>
            <p className="text-green-600 mt-2 font-medium">Save up to £250</p>
          </div> 
        ))}
      </div>
    </section>
  );
}

export default PropertyList;
