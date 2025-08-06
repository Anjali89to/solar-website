import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-white px-4 sm:px-6 lg:px-20 py-12 flex flex-col lg:flex-row items-center gap-10">
      {/* Left Content Section (Text) */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">About Wattigoenergies</h2>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
          Wattigoenergies is a trusted name in the renewable energy sector, specializing in the sale and distribution of high-quality solar panels, inverters, and complete solar kits. We are passionate about helping homes and businesses make the shift to clean, affordable, and sustainable energy.
        </p>

        {/* Feature List */}
        <ul className="space-y-3">
          {[
            "Premium Solar Panels & Inverters",
            "Customized Solar Kit Solutions",
            "Reliable After-Sales Support",
            "Trusted by Hundreds of Customers"
          ].map((item, index) => (
            <li key={index} className="flex items-start">
              <FaCheckCircle className="text-green-500 mt-1 mr-2" />
              <span className="text-gray-800">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Image Section */}
      <div className="w-full lg:w-1/2">
        <img
          src="About.jpg"
          alt="Wattigoenergies solar services"
          className="w-full h-auto max-h-[500px] object-cover rounded-md shadow-md"
        />
      </div>
    </div>
  );
};

export default About;
