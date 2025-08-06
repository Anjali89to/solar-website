import React, { useEffect, useState } from 'react';

const images = [
  '/banner1.jpg',
  '/banner2.jpg',
  '/banner3.jpg',
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative bg-cover bg-center h-[90vh] sm:h-[85vh] md:h-[80vh] w-full transition-all duration-1000"
      style={{ backgroundImage: `url(${images[current]})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40" />
    </div>
  );
};

export default HeroSection;
