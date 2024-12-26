import React from "react";
import elem from "../../assets/elem.png";
const workData = {
  title: "Our works",
  subtitle: "How Indic Startupkit Worked",
  description: [
    "Indic Lancers: Crafting Digital Brilliance, Where Innovation Meets Expertise.",
    "Elevate Your Web, App, And Game Experiences With Our Design Finesse And Deep Tech Solutions. Seamless.",
  ],
  stats: [
    {
      number: "100+",
      description: "Active clients, including Fortune 500 companies",
    },
    {
      number: "20+",
      description: "Active clients, including Fortune 500 companies",
    },
  ],
  techStack: ["Figma", "React", "Node.js"],
  partners: ["Stuffin", "Stuffin", "Stuffin", "Stuffin"],
};

const OurWorks = () => {
  return (
    <div className="mx-24">
      {/* Title Section */}
      <div>
        <h1 className="text-4xl font-bold text-black font-albert">
          {workData.title}
        </h1>
        <h2
          className="text-xl font-bold font-albert  mt-3"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {workData.subtitle}
        </h2>
        <p className="mt-4 text-xl font-albert font-normal">
          Indic Lancers: Crafting Digital Brilliance, Where Innovation Meets{" "}
          <br />
          Expertise. <span className=" text-[#6927D2]">Elevate Your Web</span> ,
          App, And Game Experiences With <br /> Our Design Finesse And Deep Tech
          Solutions. Seamless{" "}
        </p>
        <button
          style={{
            background:
              "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
          }}
          className="mt-8 py-3 md:w-60 px-3 text-sm font-bold font-albert text-white rounded-lg"
        >
          Let’s Solve This Together
        </button>
      </div>

      {/* Stats and Image Section */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Stats Section */}
        <div className="space-y-24">
          {workData.stats.map((stat, index) => (
            <div key={index} className="">
              <h3 className="text-2xl font-medium mb-4">{stat.number}</h3>
              <p className="text-sm font-albert font-normal  ">
                {stat.description}
              </p>
            </div>
          ))}
          <div>
            <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
            <ul className="flex flex-col text-gray-700">
              {workData.techStack.map((tech, index) => (
                <li key={index} className=" py-1 px-3 text-xs">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Image Section */}
        <div className="col-span-2 relative">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-purple-700/60 to-black/10 z-10"></div>

          {/* Image */}
          <img
            src={elem}
            alt="Work Example"
            className="md:h-full md:w-[834px]"
          />

          {/* Text at Bottom Right */}
          <div className="absolute bottom-4 left-4 z-20">
            <p className="text-white font-bold">
              Learn why Olympiad chose Indiclancers
            </p>
            <p className="text-white">Read More ›</p>
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div className="mt-16 mb-36">
        <div className="flex  justify-between">
          {workData.partners.map((partner, index) => (
            <div
              key={index}
              className="text-center text-[#03736D] text-lg font-semibold"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorks;
