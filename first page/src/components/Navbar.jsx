import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-screen-xl mx-auto px-2 sm:px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-14 sm:h-16 w-auto" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-green-900">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/about" className="hover:text-green-600">About Us</Link>
          <Link to="/contact" className="hover:text-green-600">Contact Us</Link>
          <Link to="/career" className="hover:text-green-600">Career</Link>

          {/* ✅ Shop Now External Link */}
          <a
            href="http://shop.wattigoenergies.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800"
          >
            Shop Now
          </a>

          {/* Registration Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRegisterOpen(!registerOpen)}
              className="px-4 py-2 border border-green-700 text-green-700 rounded hover:bg-green-100"
            >
              Registration
            </button>
            {registerOpen && (
              <div className="absolute top-full left-0 bg-white border rounded shadow-md mt-2 z-50">
                <Link
                  to="/register-vendor"
                  className="block px-4 py-2 hover:bg-green-100 text-green-700"
                >
                  Register as Vendor
                </Link>
                <Link
                  to="/register-user"
                  className="block px-4 py-2 hover:bg-green-100 text-green-700"
                >
                  Register as User
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-green-700 text-2xl">
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 text-green-900">
          <Link to="/" className="block hover:text-green-600">Home</Link>
          <Link to="/about" className="block hover:text-green-600">About Us</Link>
          <Link to="/contact" className="block hover:text-green-600">Contact Us</Link>
          <Link to="/career" className="block hover:text-green-600">Career</Link>

          {/* ✅ Shop Now External Link (Mobile) */}
          <a
            href="http://shop.wattigoenergies.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800"
          >
            Shop Now
          </a>

          {/* Registration Links (Mobile) */}
          <Link
            to="/register-vendor"
            className="block w-full px-4 py-2 border border-green-700 text-green-700 rounded hover:bg-green-100 mt-2"
          >
            Register as Vendor
          </Link>
          <Link
            to="/register-user"
            className="block w-full px-4 py-2 border border-green-700 text-green-700 rounded hover:bg-green-100 mt-2"
          >
            Register as User
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
