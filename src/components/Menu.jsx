// src/components/Menu.jsx
import React from "react";

const menuItems = [
  {
    id: 1,
    name: "Cheeseburger",
    price: 5.99,
    img: "/images/Cheeseburger.jpg",
  },
  {
    id: 2,
    name: "Fries",
    price: 2.99,
    img: "/images/Fries.jpg",
  },
  {
    id: 3,
    name: "Pizza Slice",
    price: 3.49,
    img: "/images/Pizza Slice.jpg",
  },
  {
    id: 4,
    name: "Chicken Nuggets",
    price: 4.99,
    img: "/images/Chicken Nuggets.jpg",
  },
  {
    id: 5,
    name: "Soft Drink",
    price: 1.99,
    img: "/images/Soft Drink.jpg",
  },
];

function Menu() {
  return (
    <section id="menu" className="py-12 bg-white">
      <h2 className="text-3xl font-bold text-center text-red-600 mb-8">
        Our Menu
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 md:px-16">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-yellow-100 p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition"
          >
            <div className="w-40 h-40 flex items-center justify-center overflow-hidden rounded-lg bg-white shadow-md">
              <img
                src={item.img}
                alt={item.name}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-xl font-semibold mt-4">{item.name}</h3>
            <p className="text-gray-700 mb-4">${item.price.toFixed(2)}</p>
            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
