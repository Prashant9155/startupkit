import React from "react";
import testimonial from "../../assets/testimonial.png";
import stuffin from "../../assets/stuffin.png";

const Testimonials = () => {
  return (
    <div className="">
      <div className="text-[#6927D2] md:text-5xl text-xl justify-center flex md:mb-16 mb-12 font-bold text-center">
        Built for founders like you <br /> loved by founders like you
      </div>
      <div className="flex flex-col md:flex-row justify-between m-6 md:mx-10">
        {/* Left Column with Two Cards */}
        <div className="flex flex-col w-full md:w-[386px] mx-2">
          {/* First Card */}
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-t-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pr-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="ml-5">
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
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-b-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pr-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="ml-5">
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
        <div className="flex flex-col   rounded-md  w-full md:w-[386px] mx-2 bg-white">
          <div className="flex md:text-base  text-xs font-albert gap-9 mb-2">
            <p className="  font-bold">Name</p>
            <p className="font-normal">Ceo and Founder Juno</p>
          </div>
          <div className="flex gap-1 items-center">
            <img src={stuffin} className="md:w-5 h-7" />
            <p className="text-xs font-extrabold font-montserrat mr-3">
              Stuffin
            </p>
            <p className="font-normal md:text-base text-xs">
              Ceo and Founder Juno
            </p>
          </div>
          <div className="">
            <div className="bg-[#D9D9D9] md:w-[380px] w-[370px] h-[299px] md:my-7 my-4 md:h-[241px] pt-7  rounded-xl"></div>
          </div>
          <p className="md:text-sm text-xs font-albert font-normal  mb-8">
            You can have an AI Writting Assistant, trained to write killer
            Tweets and replies, in your tone of voice, that also knows{" "}
          </p>
          <div className="md:flex justify-center items-start hidden ">
            <button className="bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4">
              Book a Demo
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div className="flex flex-col w-full md:w-[386px] mx-2 md:mt-0 mt-10">
          {/* First Card */}
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-t-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pl-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="ml-5">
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
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-b-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pl-7 ">
            <div className="flex items-center mb-4">
              <img src={testimonial} alt="Person" className="w-24 h-28" />
              <div className="ml-5">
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
        <div className="flex justify-center items-start md:hidden ">
          <button className="bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md ">
            Book a Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
