import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Contact from "./components/Contact";
import Order from "./components/Order";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Menu />
      <Contact />
      <Order />
      <Footer />
    </div>
  );
}

export default App;
