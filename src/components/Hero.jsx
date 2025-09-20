// src/components/Hero.jsx
import React from "react";

function Hero() {
  return (
    <section
      id="home"
      className="bg-yellow-200 flex flex-col items-center justify-center text-center h-[80vh] px-4"
    >
      <h1 className="text-4xl md:text-6xl font-extrabold text-red-600 mb-6">
        Welcome to FastFoodX 🍔🍟
      </h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8">
        Delicious meals delivered fast!
      </p>
      <a
        href="#menu"
        className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-red-700 transition"
      >
        Order Now
      </a>
    </section>
  );
}

export default Hero;
