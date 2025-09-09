// src/components/Intro.jsx
import { Link } from "react-router-dom";
import left from "../../asset/left.svg";
import right from "../../asset/right.svg";
import swirly from "../../asset/swirly.svg";
import img from './atten.png';

export default function Intro() {
  return (
    <div className="relative container mx-auto px-4 pt-4 md:px-4  md:pt-4 flex flex-col items-center text-white text-center">

      <div className="absolute top-0 w-80 md:w-[30vw] md:mt-4 flex items-center justify-center">
        <img src={img} alt="/" className="w-[90%]"/>
        </div>


      {/* Main Heading */}
      <h1 className="font-poppins mt-6 md:mt-16 font-bold leading-tight text-3xl sm:text-4xl md:text-6xl lg:text-6xl max-w-5xl">
        We <span className="gr-text">Help Founders</span> Turn Startup Ideas
        Into <span className="gr-text">Investor-Ready</span> Products
        <span className="hidden md:inline">.</span>
        <span className="md:hidden">!</span>
      </h1>

      {/* Sub Description */}
      <p className="font-poppins mt-1 md:mt-2 font-light text-white text-sm sm:text-sm md:text-lg lg:text-lg">
        <span className="hidden md:block">
          Get your App, Website, Brand Kit, and Marketing Assets ready to
          attract
          <br />
          customers & investors — with 3 months of free support included.
        </span>
        <span className="md:hidden text-[12px] font-light">
          Generate a predictable & sustainable revenue <br /> <span>stream for your business while achieving</span><br />
           maximum scalability!
        </span>
      </p>

      {/* Floating Badges (Desktop Only) */}
      <div className="hidden md:block font-albert">
        {/* Badge 1 */}
        <div className="absolute top-[60%] left-[-2%]">
          <span className="border border-white/20 bg-white/5 px-3 py-1 rounded-2xl text-sm font-extralight text-gray-400">
            📱 MVP In 45–90 Days
          </span>
        </div>
        <img
          src={left}
          alt="arrow"
          className="absolute top-[56%] left-[12%] w-12"
        />

        {/* Badge 2 */}
        <div className="absolute top-[84%] left-[20%]">
          <span className="border border-white/20 bg-white/5 px-3 py-1 rounded-2xl text-sm font-extralight text-gray-400">
            🚀 Pitch to Product
          </span>
        </div>
        <img
          src={swirly}
          alt="arrow"
          className="absolute top-[66%] left-[28%] w-6"
        />

        {/* Badge 3 */}
        <div className="absolute top-[60%] right-[-2%]">
          <span className="border border-white/20 bg-white/5 px-3 py-1 rounded-2xl text-sm font-extralight text-gray-400">
            🤝 Founder To Founder Approach
          </span>
        </div>
        <img
          src={right}
          alt="arrow"
          className="absolute top-[56%] right-[18%] w-12"
        />

        {/* Badge 4 */}
        <div className="absolute top-[80%] right-[18%]">
          <span className="border border-white/20 bg-white/5 px-3 py-1 rounded-2xl text-sm font-extralight text-gray-400">
            💡 Develop Now Pay Later
          </span>
        </div>
        <img
          src={right}
          alt="arrow"
          className="absolute top-[75%] right-[32%] w-12"
        />
      </div>

      {/* Stacked Badges (Mobile Only) */}
      <div className="font-albert flex flex-col items-center gap-2 mt-4 w-full max-w-xs md:hidden">
        <div className="w-fit border border-white/20 bg-white/5 text-white px-3 py-1 rounded-xl text-[10px] font-light">
          🚀{" "} Pitch to Product
        </div>
         <div className="w-fit border border-white/20 bg-white/5 text-white px-3 py-1 rounded-xl text-[10px] font-light">
          📱 MVP In 45–90 Days
        </div>
         <div className="w-fit border border-white/20 bg-white/5 text-white px-3 py-1 rounded-xl text-[10px] font-light">
          💡 Develop Now Pay Later
        </div>
         <div className="w-fit border border-white/20 bg-white/5 text-white px-3 py-1 rounded-xl text-[10px] font-light">
          🤝 Founder To Founder Approach
        </div>
      </div>

      {/* CTA Button */}
      <Link
        to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true&layout=mobile"
        className="mt-3 md:mt-8 gr-bg px-12 py-3 rounded-xl border-2 font-semibold shadow-lg hover:opacity-90 transition"
      >
        Book Call With Us
      </Link>
    </div>
  );
}
