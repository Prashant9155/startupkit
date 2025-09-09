import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import img from "./img1.png";
import img1 from "./img2.png";
import img2 from "./img3.png";
import SectionHeader from "../../utils/SectionHeader";

const images = [img, img1, img2, img1, img2];

const ResultsCarousel = () => {
  const swiperRef = useRef(null);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <SectionHeader
        badgeText="✨ Dynamic Results"
        title={
          <>
            <span className="mt-2">See The Impact</span>
            <br />
            <span className="gr-text">Our Startup Kit Created</span>
          </>
        }
          subtitle={
            <>
              <span className="text-xs md:text-base font-light text-gray-300">
               Here’s a glimpse of the branding, websites, and <br />social media we’ve crafted for startups.   
              </span>
            </>
          }
      />

      {/* Carousel */}
      <div
        className="mt-4"
        onMouseEnter={() => swiperRef.current?.autoplay.stop()}
        onMouseLeave={() => swiperRef.current?.autoplay.start()}
      >
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          spaceBetween={24}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ el: ".custom-pagination", clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 }, // mobile
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 3 }, // desktop
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {images.map((src, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-full h-[420px] md:h-[380px] lg:h-[520px] flex items-center justify-center rounded-xl overflow-hidden shadow-lg">
                <img
                  src={src}
                  alt={`Slide ${idx}`}
                  className="w-full h-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Pagination Dots BELOW images */}
      <div className="flex justify-center items-center mt-6">
        <div className="custom-pagination text-white"></div>
      </div>
    </div>
  );
};

export default ResultsCarousel;
