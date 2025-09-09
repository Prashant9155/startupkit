// src/components/PortfolioShowcase.jsx
import { useState, useEffect } from "react";
import socialImg from "../../asset/whatWeDo/img1.png";
import brandImg from "../../asset/whatWeDo/img2.png";
import techImg from "../../asset/whatWeDo/img3.png";
import SectionHeader from "../../utils/SectionHeader";

export default function PortfolioShowcase() {
  const items = [
    { id: 1, src: socialImg, alt: "Social Media Kit" },
    { id: 2, src: brandImg, alt: "Brand Kit" },
    { id: 3, src: techImg, alt: "Tech Kit" },
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  // Jump to slide manually
  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="w-full py-4 px-2 md:py-12" id="about">
      {/* Heading */}
      <SectionHeader
        badgeText="🚀 What We Do"
        title={
          <>
            <span className="gr-text">Tech Development, Branding &</span>
            <br />
            <span> Social Media Setup</span>
          </>
        }
        subtitle={
          <>
            <span className="text-xs md:text-base font-light text-gray-300">
              Get your App, Website, Brand Kit, and Marketing Assets<br /> ready to
              attract customers & investors — with <br/> 3 months of free support
              included.
            </span>
          </>
        }
      />

      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-3 gap-8 max-w-7xl mx-auto">
        {items.map((item) => (
          <img
            key={item.id}
            src={item.src}
            alt={item.alt}
            className="w-full h-[560px] object-cover rounded-2xl mt-10"
          />
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="md:hidden overflow-hidden max-w-xs mx-auto relative">
        {/* Slider */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {items.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="w-full h-[440px] object-cover flex-shrink-0 rounded-2xl"
            />
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index ? "bg-purple-600 w-6" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
