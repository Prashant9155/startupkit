import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import vid1 from "./vid1.mp4";
import vid2 from "./vid2.mp4";
import vid3 from "./vid3.mp4";
import SectionHeader from "../../utils/SectionHeader";

export default function FoundersCarousel() {
  const swiperRef = useRef(null);

  const slides = [
    { id: 1, video: vid1 },
    { id: 2, video: vid2 },
    { id: 3, video: vid3 },
    { id: 4, video: vid1 },
    { id: 5, video: vid2 },
    { id: 6, video: vid3 },
  ];

  // ✅ Handle video play/pause
  const handleVideoEvents = (videoEl) => {
    if (!videoEl) return;

    videoEl.addEventListener("play", () => {
      swiperRef.current?.autoplay.stop();
    });

    videoEl.addEventListener("pause", () => {
      swiperRef.current?.autoplay.start();
    });

    videoEl.addEventListener("ended", () => {
      swiperRef.current?.autoplay.start();
    });
  };

  return (
    <div
      className="w-full max-w-7xl mx-auto py-4 md:py-12"
      id="testimonial"
      onMouseEnter={() => swiperRef.current?.autoplay.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay.start()}
    >
      {/* ✅ Section Header */}
      <SectionHeader
        badgeText="🥇 Testimonials"
        title={
          <>
            <span className="">Our Grateful </span>
            <span className="gr-text">Founders</span>
          </>
        }
        subtitle={
          <>
            <span className="text-xs md:text-base font-light text-gray-300">
              Real stories and testimonials from founders <br /> who launched
              with us.
            </span>
          </>
        }
      />

      {/* ✅ Swiper Carousel */}
      <Swiper
        modules={[Autoplay]}
        loop={true}
        spaceBetween={24}
        autoplay={{
          delay: 2500, // ⏳ wait 2.5s before sliding
          disableOnInteraction: false,
        }}
        speed={800} // 🎬 smooth transition
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 }, // tablet
          1024: { slidesPerView: 3 }, // desktop
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="px-2 mt-10"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id}>
            <div className="w-[90%] ml-[5%] md:m-0 md:w-full h-[520px] md:h-[640px] flex items-center justify-center rounded-2xl overflow-hidden ring-1 ring-white/5 bg-black">
              <video
                src={s.video}
                controls
                preload="metadata"
                className="h-full w-full object-cover"
                ref={handleVideoEvents} // ✅ attach event listeners
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
