// src/components/TrustSection.jsx
import hcl from "../../asset/hcl.png";
import microsoft from "../../asset/m.png";
import sony from "../../asset/s.png";

export default function TrustSection() {
  return (
    <div className="w-full text-white pt-1 px-2 md:pt-4 text-center flex flex-col items-center justify-between">
      {/* Rating Text */}
      <p className="text-[10px] md:text-base text-white font-normal font-jetbrains">
        Rated <span className="font-semibold">4.9/5</span> on google & clutch by{" "}
        <span className="">50+ <br />happy startups.</span>
      </p>

      {/* Ex Engineers Info */}
      <p className="mt-3 md:mt-4 font-poppins text-[#CBFF1F] font-medium text-xs md:text-sm">
        Run By Ex Engineers Of
      </p>

      {/* Company Logos */}
      <div className="flex justify-center justifu-center w-full gap-2 my-2">
        <img src={hcl} alt="HCLTech" className="w-20"/>
        <img src={microsoft} alt="Microsoft" className="w-20" />
        <img src={sony} alt="Sony" className="w-20"/>
      </div>

      {/* Star Ratings */}
      <div className="flex justify-center gap-1 mt-2 text-[#CBFF1F] text-xl">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
    </div>
  );
}
