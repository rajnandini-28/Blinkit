// components/Slider.jsx

import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Slider() {
  const images = [
    "https://images.unsplash.com/photo-1542838132-92c53300491e",
    "https://images.unsplash.com/photo-1547592180-85f173990554",
    "https://images.unsplash.com/photo-1506617420156-8e4536971650",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
  ];

  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [current]);

  // Next Slide
  const nextSlide = () => {
    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  // Prev Slide
  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 mt-5">
      
      <div className="relative overflow-hidden rounded-2xl h-[220px] md:h-[350px]">
        
        {/* Slider Track */}
        <div
          className="flex transition-transform duration-700"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="banner"
              className="w-full flex-shrink-0 object-cover h-[220px] md:h-[350px]"
            />
          ))}
        </div>

        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-lg"
        >
          <FaChevronLeft />
        </button>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-lg"
        >
          <FaChevronRight />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-3 w-3 rounded-full ${
                current === index
                  ? "bg-white"
                  : "bg-white/50"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}