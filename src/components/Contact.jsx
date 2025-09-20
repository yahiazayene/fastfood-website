// src/components/Contact.jsx
import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-12 bg-yellow-50">
      <h2 className="text-3xl font-bold text-center text-red-600 mb-8">
        Contact Us
      </h2>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-6">
        {/* Contact Info */}
        <div className="space-y-4">
          <p className="text-lg">
            📍 Address:{" "}
            <span className="font-semibold">123 FastFood St, Food City</span>
          </p>
          <p className="text-lg">📞 Phone: (123) 456-7890</p>
          <p className="text-lg">📧 Email: support@fastfoodx.com</p>
        </div>

        {/* Contact Form */}
        <form className="bg-white p-6 rounded-lg shadow-lg space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-2 rounded"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full border p-2 rounded"
          ></textarea>
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition w-full"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
