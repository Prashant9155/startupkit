// src/components/SectionHeader.jsx
import React from "react";

export default function SectionHeader({ badgeText, title, subtitle }) {
  return (
    <div className="text-center mb-5 md:mb-8 flex flex-col items-center  font-poppins">
      {/* Badge */}
      {badgeText && (
        <div className="p-[1px] rounded-3xl bg-gradient-to-r from-[#A275DA] to-[#4141FA] w-fit">
          <p className="bg-gray-800 text-white px-4 py-1 rounded-3xl text-xs md:text-sm">
            {badgeText}
          </p>
        </div>
      )}

      {/* Title */}
      {title && (
        <h2 className="text-lg text-center md:text-4xl font-bold text-white md:mt-4 mt-2">
          {title}
        </h2>
      )}

      {/* Subtitle */}
      {subtitle && (
        <p className="text-gray-300 md:mt-2 mt-1  max-w-2xl mx-auto text-[10px] md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
