// src/components/Order.jsx
import React from "react";

function Order() {
  return (
    <section id="order" className="py-12 bg-white">
      <h2 className="text-3xl font-bold text-center text-red-600 mb-8">
        Place Your Order
      </h2>

      <div className="max-w-xl mx-auto bg-yellow-50 p-6 rounded-lg shadow-lg">
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Your Address"
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="tel"
            placeholder="Your Phone Number"
            className="w-full border p-2 rounded"
            required
          />
          <select className="w-full border p-2 rounded" required>
            <option value="">Select Item</option>
            <option value="cheeseburger">Cheeseburger</option>
            <option value="fries">Fries</option>
            <option value="pizza">Pizza Slice</option>
            <option value="nuggets">Chicken Nuggets</option>
            <option value="drink">Soft Drink</option>
          </select>
          <button
            type="submit"
            className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Submit Order
          </button>
        </form>
      </div>
    </section>
  );
}

export default Order;
