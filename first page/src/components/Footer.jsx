import React from "react";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
import { FiPhoneCall, FiMail, FiSmartphone, FiGlobe } from "react-icons/fi";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#1a1a1a", color: "#fff", padding: "40px 20px" }}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        
        {/* Office Info */}
        <div>
          <h3 className="text-lg font-bold mb-2">Registered Office:</h3>
          <p>Wattigoenergies Pvt. Ltd.<br />
          123 Green Energy Lane, Near Solar Circle,<br />
          Sector 21, Delhi – 110015<br />
          CIN No. – U12345DL2023PLC123456</p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-2">Corporate Office:</h3>
          <p>Wattigoenergies Pvt. Ltd.<br />
          Plot No. 42, TechZone, Ecotech-III,<br />
          Greater Noida, Uttar Pradesh – 201308</p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-2">Factory Address:</h3>
          <p>Wattigoenergies Pvt. Ltd.<br />
          Plot No. 10, Industrial Area, Bawal,<br />
          Haryana – 123501</p>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-lg font-bold mb-2">Contact Us</h3>
          <p className="flex items-center gap-2"><FiPhoneCall /> For Sales: +91 99999 88888</p>
          <p className="flex items-center gap-2"><FiMail /> sales@wattigo.com</p>
          <p className="flex items-center gap-2"><FiSmartphone /> Support: +91 88888 77777</p>
          <p className="flex items-center gap-2"><FiGlobe /> support@wattigo.com</p>

          <div className="flex gap-4 mt-4 text-xl">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <hr className="my-6 border-gray-700" />

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul>
            <li><a href="#">Solar Batee</a></li>
            <li><a href="#">Solar Inverter</a></li>
            <li><a href="#">Solar Panels</a></li>
            <li><a href="#">Lithium Battery</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Policies</h3>
          <ul>
            <li><a href="#">Cancellation & Returns</a></li>
            <li><a href="#">Shipping & Payments</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Categories</h3>
          <ul>
            <li><a href="#">Off Grid Systems</a></li>
            <li><a href="#">On Grid Systems</a></li>
            <li><a href="#">Hybrid Solutions</a></li>
            <li><a href="#">Solar Accessories</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Support</h3>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Customer Service</a></li>
            <li><a href="#">Warranty Info</a></li>
            <li><a href="#">Installation Guide</a></li>
          </ul>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-8 text-xs">
        © 2025 Wattigoenergies — Powered by Solar Batee
      </p>
    </footer>
  );
};

export default Footer;
