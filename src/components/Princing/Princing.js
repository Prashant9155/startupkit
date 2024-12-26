import React from "react";
import cash from "../../assets/paylater-icon.png";
import PricingTable from "./PrincingTable";

const Princing = () => {
  return (
    <div className="mt-52">
      <div className="flex justify-center items-center flex-col">
        <p className="font-bold  font-albert text-4xl mb-4">
          We have got a Plans for you
        </p>
        <p
          className="text-2xl font-albert font-bold "
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Choose the perfect plan to bring your MVP to life in just 15 days.
        </p>
      </div>
      <div className="mt-10 flex justify-center items-center">
        <div class="rounded-[7.5px] w-56 border-[0.75px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA] shadow-[0px_3px_18px_rgba(0,0,0,0.25)] backdrop-blur-[6px]">
          <div className="flex items-center gap-2 py-2">
            <img src={cash} className="w-10 h-10" />
            <p className="text-sm font-albert text-white font-medium">
              Develop now Paylater
            </p>
          </div>
        </div>
      </div>
      <PricingTable />
    </div>
  );
};

export default Princing;
