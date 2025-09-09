import CenterCard from "./CenterCard";
import FirstTestimonial from "./FirstTestimonial";
import SecondTestimonial from "./SecondTestimonial";
import ThirdTestimonial from "./ThirdTestimonial";
import FourthTestimonial from "./FourthTestimonial";
import circle from "../../assets/circleYou.png";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const Testimonials = () => {
  const handleScheduleClick = () => fbqTrackEvent("Schedule");

  return (
    <div id="testimonial">
      {/* Heading */}
      <div className="text-[#6927D2] md:text-5xl my-8 text-xl flex items-center justify-center md:leading-[140%] font-bold">
        <div className="font-montserratTwo text-center md:text-left">
          Built for founders like you <br />
          loved by founders like
          <span className="relative inline-block md:top-0 md:w-[12rem] w-[4rem] md:left-4 left-2">
            <span className="relative z-10"> you</span>
            <img
              src={circle}
              alt=""
              className="absolute inset-0 md:-top-2 -left-5 top-0 h-8 md:-left-12 md:h-auto object-cover -z-10"
            />
          </span>
        </div>
      </div>

      {/* Equal-height 3-column layout on desktop */}
      <div className="m-4 md:mx-0 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* LEFT column (single bordered container) */}
          <div className="flex flex-col h-full rounded-xl md:border border-[#A275DA] p-5">
            <div className="mb-8">
              <FirstTestimonial />
            </div>
            <div className="mt-auto">
              <SecondTestimonial />
            </div>
          </div>

          {/* CENTER column (card, fills height) */}
          <div className="bg-white rounded-xl h-full shadow-sm ring-1 ring-[#A275DA]/40 p-6 flex flex-col">
            <CenterCard />
          </div>

          {/* RIGHT column (single bordered container) */}
          <div className="flex flex-col h-full rounded-xl md:border border-[#A275DA] p-5">
            <div className="mb-8">
              <ThirdTestimonial />
            </div>
            <div className="mt-auto">
              <FourthTestimonial />
            </div>
          </div>
        </div>

        {/* Mobile CTA (kept) */}
        <div
          className="flex justify-center items-start md:hidden"
        >
          <a
            onClick={handleScheduleClick}
            // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
