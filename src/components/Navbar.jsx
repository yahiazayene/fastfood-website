// src/components/Navbar.jsx
import React from "react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-red-600 text-white">
      {/* Logo */}
      <h1 className="text-2xl font-bold">FastFoodX 🍔🍟</h1>

      {/* Links */}
      <ul className="hidden md:flex space-x-6 font-medium">
        <li>
          <a href="#home" className="hover:text-yellow-300">
            Home
          </a>
        </li>
        <li>
          <a href="#menu" className="hover:text-yellow-300">
            Menu
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-yellow-300">
            Contact
          </a>
        </li>
        <li>
          <a href="#order" className="hover:text-yellow-300">
            Order
          </a>
        </li>
      </ul>

      {/* Mobile Hamburger */}
      <button className="md:hidden text-2xl">☰</button>
    </nav>
  );
}

export default Navbar;
