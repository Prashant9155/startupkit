import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import img1 from "./maideaze.svg";
import img2 from "./solidwealth.svg";
import img3 from "./wildflower.svg";

const LoginFlowSlider = () => {
  const images = [img1, img2, img3];
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="flex flex-col items-center w-full ">
        <h1 className="text-center my-4 bg-gradient-to-r from-[#A275DA] to-[#4141FA] bg-clip-text text-transparent font-semibold text-xl lg:text-3xl">Login</h1>
      {/* Slider Container */}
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

      {/* Arrows Below */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={prevSlide}
          className="bg-white p-3 rounded-full shadow hover:bg-gray-100"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white p-3 rounded-full shadow hover:bg-gray-100"
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default LoginFlowSlider;
