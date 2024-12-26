import React from "react";

const Intro = () => {
  return (
    <div className="">
      <h1 className="text-7xl font-albert font-bold text-center bg-clip-text text-transparent bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA]">
        The Startup Kit
      </h1>

      <p className="text-center font-medium mt-4 text-xl font-albert text-black">
        The StartUp{" "}
        <span className="text-[#6927D2]">Kit is an all-inclusive </span>
        solution designed to take your startup from concept to market in a{" "}
        <span className="text-[#6927D2]">
          streamlined, <br /> efficient, and cost-effective manner.
        </span>
      </p>
    </div>
  );
};

export default Intro;
