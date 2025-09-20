// src/components/Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer className="bg-red-600 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        {/* Logo */}
        <h2 className="text-xl font-bold">FastFoodX 🍔🍟</h2>

        {/* Links */}
        <ul className="flex space-x-6">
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

        {/* Social Media */}
        <div className="flex space-x-4 text-2xl">
          <a href="#" className="hover:text-yellow-300">
            📘
          </a>
          <a href="#" className="hover:text-yellow-300">
            📸
          </a>
          <a href="#" className="hover:text-yellow-300">
            🐦
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-4 text-sm text-gray-200">
        © {new Date().getFullYear()} FastFoodX. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
