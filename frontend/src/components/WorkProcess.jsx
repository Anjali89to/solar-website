import React from "react";
import { FaSearch, FaPencilAlt, FaSolarPanel } from "react-icons/fa";

const steps = [
  {
    id: "01",
    title: "Project Planning",
    icon: <FaPencilAlt size={30} className="text-white" />,
    desc: "We start by understanding your needs and designing a solar solution that fits perfectly.",
  },
  {
    id: "02",
    title: "Research & Analysis",
    icon: <FaSearch size={30} className="text-white" />,
    desc: "We analyze your location, usage, and budget to ensure the most efficient system.",
  },
  {
    id: "03",
    title: "Solar Installation",
    icon: <FaSolarPanel size={30} className="text-white" />,
    desc: "Our experts ensure seamless installation and performance monitoring of your solar setup.",
  },
];

const WorkProcess = () => {
  return (
    <section className="py-16 bg-white px-4 sm:px-6 lg:px-16 text-center">
      <h3 className="text-green-500 font-semibold uppercase tracking-wider text-sm">
        Our Latest Process
      </h3>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-green-900 mb-10 sm:mb-12">
        Our Work Process
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.id} className="relative flex flex-col items-center text-center px-4">
            {/* Green Icon Box */}
            <div className="bg-lime-400 rounded-3xl p-6 shadow-xl flex items-center justify-center w-[80px] h-[80px]">
              {step.icon}
            </div>

            {/* Step Number Circle */}
            <div className="absolute -top-3 -right-3 bg-lime-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold border-4 border-white shadow-md">
              {step.id}
            </div>

            {/* Title & Description */}
            <h4 className="text-lg sm:text-xl font-bold text-green-900 mt-6">
              {step.title}
            </h4>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              {step.desc}
            </p>

            {/* Arrow for large screens only */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-16 right-[-110px]">
                <svg
                  width="120"
                  height="50"
                  fill="none"
                  stroke="#B2F2BB"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  aria-hidden="true"
                >
                  <path d="M0,25 C40,0 80,50 120,25" />
                  <polygon points="118,25 112,20 112,30" fill="#B2F2BB" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkProcess;
