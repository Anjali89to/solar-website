import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo Only (Brand text removed) */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Wattigo Logo"
            className="w-16 h-16 object-contain"
          />
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-gray-800 text-2xl">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium font-playfair">
          {["Home", "About Us", "Services", "Collections", "Contact"].map((label, i) => (
            <Link
              key={i}
              to={["/", "/about", "/services", "/project", "/contact"][i]}
              className="relative group hover:text-green-500"
            >
              {label}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-4 font-playfair">
          {["Home", "About Us", "Services", "Collections", "Contact"].map((label, i) => (
            <Link
              key={i}
              to={["/", "/about", "/services", "/project", "/contact"][i]}
              onClick={() => setOpen(false)}
              className="block text-gray-700 hover:text-green-500"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
