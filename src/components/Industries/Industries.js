import React from "react";

const industries = [
  "FINTECH",
  "GOVERNMENT",
  "HEALTHCARE",
  "ENERGY",
  "AGRICULTURE",
];

const Industries = () => {
  return (
    <div>
      <div className="flex flex-col justify-center items-center">
        <h1 className="mb-4 text-4xl font-albert font-bold">Industries</h1>
        <h2
          className="font-bold text-2xl font-albert mb-20"
          style={{
            color: "transparent",
            background: " linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Game-changing solutions tailored for every sector
        </h2>
      </div>

      <div className="flex justify-center items-center space-x-16 mb-36 ">
        {industries.map((industry, index) => (
          <div
            key={index}
            style={{
              background: "rgba(105, 39, 210, 0.80)",
              boxShadow: "-4px 4px 10px 0px rgba(105, 39, 210, 0.62)",
            }}
            className=" text-white py-6 px-10 rounded-tr-3xl rounded-bl-3xl  text-center font-bold text-base"
          >
            {industry}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Industries;
