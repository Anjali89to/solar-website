import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

const TopBar = () => {
  return (
    <div className="bg-green-900 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

        {/* Left Side: Email & Phone */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <FaEnvelope className="text-white" />
            <a
              href="mailto:wattigoenergies@gmail.com"
              className="hover:underline break-all"
            >
              wattigoenergies@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <FaPhone className="text-white" />
            <a href="tel:+919821625193" className="hover:underline">
              +91 9821625193
            </a>
          </div>
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex justify-center sm:justify-end gap-4">
          <a href="#" aria-label="Instagram">
            <FaInstagram className="text-white hover:text-green-300 transition-colors" />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF className="text-white hover:text-green-300 transition-colors" />
          </a>
          <a href="#" aria-label="WhatsApp">
            <FaWhatsapp className="text-white hover:text-green-300 transition-colors" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
