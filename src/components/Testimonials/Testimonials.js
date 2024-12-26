import React from "react";
import testimonial from "../../assets/testimonial.png";
import stuffin from "../../assets/stuffin.png";

const Testimonials = () => {
  return (
    <div>
      <div className="text-[#6927D2] text-5xl justify-center flex mb-16 font-bold text-center">
        Built for founders like you <br /> loved by founders like you
      </div>
      <div className="flex flex-col md:flex-row justify-between  mx-10">
        {/* Left Column with Two Cards */}
        <div className="flex flex-col w-full md:w-[386px] mx-2">
          {/* First Card */}
          <div className="flex flex-col items-start border border-l-0 border-t-0 border-r-[#A275DA] border-b-[#A275DA] pt-7 pb-3 pr-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="md:ml-5">
                <p className="text-xs text-black font-normal font-albert mb-2">
                  LEADERSHIP
                </p>
                <h2 className="text-sm font-bold font-albert mb-2">Name</h2>
                <p className="text-sm font-normal font-albert mb-2">
                  CEO and Founder Juno
                </p>

                <div className="flex gap-1 items-center">
                  <img src={stuffin} className="md:w-5 h-7" />
                  <p className="text-xs font-extrabold font-montserrat">
                    Stuffin
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm font-normal font-albert">
              You can have an AI Writing Assistant, trained to write killer
              Tweets and replies, in your tone of voice, that also knows what
              you think about topics discussed. You can have an AI Writing 🤖
            </p>
          </div>

          {/* Second Card (Duplicate of Left Card) */}
          <div className="flex flex-col items-start border border-l-0 border-t-0 border-r-[#A275DA] border-b-0 pt-7 pb-3 pr-7">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="md:ml-5">
                <p className="text-xs text-black font-normal font-albert mb-2">
                  LEADERSHIP
                </p>
                <h2 className="text-sm font-bold font-albert mb-2">Name</h2>
                <p className="text-sm font-normal font-albert mb-2">
                  CEO and Founder Juno
                </p>

                <div className="flex gap-1 items-center">
                  <img src={stuffin} className="md:w-5 h-7" />
                  <p className="text-xs font-extrabold font-montserrat">
                    Stuffin
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm font-normal font-albert">
              You can have an AI Writing Assistant, trained to write killer
              Tweets and replies, in your tone of voice, that also knows what
              you think about topics discussed. You can have an AI Writing 🤖
            </p>
          </div>
        </div>

        {/* Center Card */}
        <div className="flex flex-col  rounded-md  w-full md:w-[386px] mx-2 bg-white">
          <div className="flex text-base font-albert gap-9 mb-2">
            <p className="  font-bold">Name</p>
            <p className="font-normal">Ceo and Founder Juno</p>
          </div>
          <div className="flex gap-1 items-center">
            <img src={stuffin} className="md:w-5 h-7" />
            <p className="text-xs font-extrabold font-montserrat mr-3">
              Stuffin
            </p>
            <p className="font-normal">Ceo and Founder Juno</p>
          </div>
          <div className="bg-[#D9D9D9] w-[380px] my-7 h-[241px] pt-7 rounded-xl"></div>
          <p className="text-sm font-albert font-normal  mb-8">
            You can have an AI Writting Assistant, trained to write killer
            Tweets and replies, in your tone of voice, that also knows{" "}
          </p>
          <div className="flex justify-center items-start">
            <button className="bg-gradient-to-r from-blue-500 w-80 to-purple-500 text-white text-xl font-albert font-bold py-3 rounded-md mt-4">
              Book a Demo
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div className="flex flex-col w-full md:w-[386px] mx-2">
          {/* First Card */}
          <div className="flex flex-col items-start border  border-t-0 border-l-[#A275DA] border-r-0 border-b-[#A275DA] pt-7 pb-3 pl-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="md:ml-5">
                <p className="text-xs text-black font-normal font-albert mb-2">
                  LEADERSHIP
                </p>
                <h2 className="text-sm font-bold font-albert mb-2">Name</h2>
                <p className="text-sm font-normal font-albert mb-2">
                  CEO and Founder Juno
                </p>

                <div className="flex gap-1 items-center">
                  <img src={stuffin} className="md:w-5 h-7" />
                  <p className="text-xs font-extrabold font-montserrat">
                    Stuffin
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm font-normal font-albert">
              You can have an AI Writing Assistant, trained to write killer
              Tweets and replies, in your tone of voice, that also knows what
              you think about topics discussed. You can have an AI Writing 🤖
            </p>
          </div>

          {/* Second Card (Duplicate of Left Card) */}
          <div className="flex flex-col items-start border  border-b-0 border-l-[#A275DA] border-r-0 border-b-[#A275DA] pt-7 pl-7 pb-3 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="md:ml-5">
                <p className="text-xs text-black font-normal font-albert mb-2">
                  LEADERSHIP
                </p>
                <h2 className="text-sm font-bold font-albert mb-2">Name</h2>
                <p className="text-sm font-normal font-albert mb-2">
                  CEO and Founder Juno
                </p>

                <div className="flex gap-1 items-center">
                  <img src={stuffin} className="md:w-5 h-7" />
                  <p className="text-xs font-extrabold font-montserrat">
                    Stuffin
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm font-normal font-albert">
              You can have an AI Writing Assistant, trained to write killer
              Tweets and replies, in your tone of voice, that also knows what
              you think about topics discussed. You can have an AI Writing 🤖
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
