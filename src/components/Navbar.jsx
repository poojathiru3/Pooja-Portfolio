import { useState } from "react";

const Navbar = () => {
  return (
    <header className="w-full fixed top-0 left-0 bg-white/80 backdrop-blur-md shadow-sm z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-xl font-bold text-gray-900">
          Pooja<span className="text-red-500">.</span>
        </h1>

        <nav className="flex gap-8 text-gray-700 font-medium">

          <a href="#home" className="hover:text-red-500 transition">
            Home
          </a>

          <a href="#about" className="hover:text-red-500 transition">
            About
          </a>

          <a href="#projects" className="hover:text-red-500 transition">
            Portfolio
          </a>

          <a href="#contact" className="hover:text-red-500 transition">
            Contact
          </a>

        </nav>

      </div>

    </header>
  );
};

export default Navbar;