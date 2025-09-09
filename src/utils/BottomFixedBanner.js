import { useState, useEffect } from "react";
import bottomImg from "../assets/bottomIcon.png";

export default function BottomFixedBanner() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full z-[1000] shadow-[0_-2px_8px_rgba(0,0,0,0.1)]">
      {isMobile ? (
        // Mobile Layout
        <div className="flex flex-col items-center text-center bg-[#000] pt-3 px-">
          <div className="flex items-center justify-center gap-3">
            <img
              src={bottomImg}
              alt="Indic Start-Up Icon"
              className="w-12 h-12 drop-shadow-lg "
            />
            <a
              // href="https://calendly.com/admin-indiclancers/book-your-call-with-indic-lancers?month=2025-08"
              href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
              className="bg-gradient-to-r from-[#6D4AFF] to-[#4A90E2] text-white px-4 py-2 rounded-md font-semibold shadow-lg hover:shadow-xl transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book A Meeting With US
            </a>
          </div>
          <div className="w-full mt-2 p-2 text-sm font-medium bg-gradient-to-r from-[#6D4AFF] to-[#4A90E2] text-white">
            Limited Slots Available for August, <b>Book Now!</b>
          </div>
        </div>
      ) : (
        // Desktop Layout
        <div className="flex justify-around items-center bg-[#000] px-8 py-4">
          <div className="flex items-center gap-4">
            <img
              src={bottomImg}
              alt="Indic Start-Up Icon"
              className="w-16 h-16 drop-shadow-lg"
            />
            <div>
              <h3 className="text-xl font-bold text-[#6D4AFF]">
                Indic Start–Up Kit 2.0
              </h3>
              <p className="text-gray-300">
                25+ MVP Delivered, Hurry Up! Limited Slots!!!
              </p>
            </div>
          </div>
          <a
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae"
            className="bg-gradient-to-r from-[#6D4AFF] to-[#4A90E2] text-white px-6 py-3 rounded-md font-semibold shadow-lg hover:shadow-xl transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book A Meeting With US
          </a>
        </div>
      )}
    </div>
  );
}