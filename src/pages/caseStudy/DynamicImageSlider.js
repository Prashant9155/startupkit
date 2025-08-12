// src/components/DynamicImageSlider.jsx
import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function DynamicImageSlider({ title, images = [], className = "" }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images.length) return null;

  const prev = () => setCurrentIndex((p) => (p === 0 ? images.length - 1 : p - 1));
  const next = () => setCurrentIndex((p) => (p === images.length - 1 ? 0 : p + 1));

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      {title ? (
        <h2 className="text-center my-4 bg-gradient-to-r from-[#A275DA] to-[#4141FA] bg-clip-text text-transparent font-semibold text-xl lg:text-3xl">
          {title}
        </h2>
      ) : null}

      <div className="relative w-full overflow-hidden rounded-lg shadow-lg bg-white">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Slide ${idx + 1}`}
              className="min-w-full h-auto object-contain"
            />
          ))}
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <button onClick={prev} className="bg-white p-3 rounded-full shadow hover:bg-gray-100" aria-label="Previous">
          <FaArrowLeft />
        </button>
        <button onClick={next} className="bg-white p-3 rounded-full shadow hover:bg-gray-100" aria-label="Next">
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}
