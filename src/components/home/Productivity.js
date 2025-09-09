import { Link } from "react-router-dom";
import tag from "../productivity/Tag.png";
import rating from "../productivity/ratings.png";
import hcl from "../../asset/hcl.png";
import microsoft from "../../asset/m.png";
import sony from "../../asset/s.png";

const Productivity = () => {
  return (
    <div className="w-full flex justify-center items-center md:py-12 md:px-4 py-6 px-4">
      <div
        className="max-w-3xl w-full flex flex-col font-poppins items-center justify-center rounded-[2rem] md:p-8 p-4 text-center shadow-xl 
        bg-gradient-to-br from-[#A275DA] via-[#141414]/30  border border-white/10 relative"
      >
        <Link
          to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae"
          className="w-40 h-12"
        >
          <img src={tag} alt="/book-now" className="w-full" />
        </Link>

        {/* Subheading */}
        <div className="mb-3 hidden md:block mt-2">
          <span className="px-6 py-2 text-sm font-medium rounded-full bg-black shadow-sm text-[#A275DA]">
            Take the First Step Toward Efficiency
          </span>
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-4xl font-bold text-white mb-2 font-poppins">
          Like What You See ?
        </h2>

        {/* Subtext */}
        <p className=" hidden md:block text-gray-300 mb-4 md:mb-8 md:text-sm">
          We’ve helped 50+ founders go from raw ideas to polished products —
          complete with apps,
          <br /> websites, brands, and marketing kits.
        </p>
        <p className="block md:hidden text-gray-300 mb-4 md:mb-8 text-[10px]">
          We’ve helped 50+ founders go from raw ideas to polished <br />{" "}
          products — complete with apps, websites, brands, and <br /> marketing
          kits.
        </p>

        <div className="md:hidden blobk">
          {/* Ex Engineers Info */}
          <p className="mt-2 md:mt-2 font-poppins text-[#CBFF1F] font-medium text-xs md:text-sm">
            Run By Ex Engineers Of
          </p>

          {/* Company Logos */}
          <div className="flex justify-center justifu-center w-full gap-2 my-2">
            <img src={hcl} alt="HCLTech" className="w-20" />
            <img src={microsoft} alt="Microsoft" className="w-20" />
            <img src={sony} alt="Sony" className="w-20" />
          </div>
        </div>

        <p className="my-1 md:hidden font-albert text-[#CBFF1F] font-medium text-xs md:text-sm">
          Minimum revenue of 10k Dirhams required to apply!
        </p>

        {/* Free Trial Button */}
        <Link
          to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae"
          className="md:mb-8 mb-4 rounded-xl gr-bg2 border text-white w-[96%] md:w-[50%] py-2"
        >
          Book Call With Us
        </Link>

        {/* Star Ratings */}
        <div className="md:hidden block">
          <div className="flex justify-center gap-1 mb-2 text-[#CBFF1F] text-xl">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <p className="text-[10px] md:text-base text-white font-normal font-poppins mb-2">
            Rated <span className="font-semibold">4.9/5</span> on google &
            clutch by{" "}
            <span className="">
              50+ happy<br />
               startups.
            </span>
          </p>
        </div>
        {/* Ratings */}
        <div className="flex flex-row justify-center items-center gap-2">
          {/* Clutch */}
          <img src={rating} alt="ratings" className="w-[60%]" />
        </div>
      </div>
    </div>
  );
};

export default Productivity;
