import React from "react";
import plus from "../../assets/plus.png";
import call from "../../assets/call.png";

const data = [
  { id: 1, title: "Book A Call", image: call },
  { id: 2, title: "Flexible Payments", image: call },
  { id: 3, title: "Track Progress", image: call },
  { id: 4, title: "MVP in 45-90 Days", image: call },
];

const CardsSection = () => {
  return (
    <div
      className="relative"
      style={{
        background: "rgba(105, 39, 210, 0.009)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(1.5px)",
      }}
    >
      {/* Purple Background */}
      <div className="absolute md:block inset-0 h-80 mt-40 hidden bg-[#6927D2] rounded-lg -z-10"></div>
      {/* Cards */}
      <div className="md:flex grid grid-cols-2  md:flex-wrap  md:justify-end justify-start gap-8 md:gap-[40px] md:p-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="flex flex-col  items-start shadow-md bg-white w-36 h-44 md:w-[270px] md:h-[290px] rounded-3xl py-2 md:py-6 md:px-4 px-2"
          >
            <div className="flex items-center mb-3 md:mb-0 justify-center py-3 w-6 h-5 md:w-8 md:h-8 rounded-full bg-[#6927D2] text-xs md:text-xl font-bold text-white">
              {item.id}
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="md:w-32 md:h-32 w-16 h-16"
                />
              </div>
              <p className="md:text-2xl text-xs font-bold md:mb-4 mb-2 text-center">
                {item.title}
              </p>
              <img
                src={plus}
                className="md:w-11 md:h-11 w-6 h-6"
                alt="Plus Icon"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsSection;
