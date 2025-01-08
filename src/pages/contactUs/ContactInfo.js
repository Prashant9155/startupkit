import React from "react";

const ContactInfo = () => {
  return (
    <>
      <div className="bg-gray-100 shadow-md flex gap-20 rounded-lg p-10 max-w-full mx-auto mt-10">
        <div>
          <h2 className="text-lg font-normal font-inter mb-4">Contact Info</h2>
          <p className="text-4xl font-bold  font-inter leading-[130%]">
            We are always happy to assist you
          </p>
        </div>

        <div className="flex gap-10 items-start">
          <div>
            <h3 className="text-base font-inter font-semibold mb-5">
              Email Address
            </h3>
            <p className="text-base font-inter font-semibold mb-5">
              help@info.com
            </p>
            <p className="text-sm font-normal font-inter">
              Assistance hours: <br /> Monday - Friday 6 am to 8 pm EST
            </p>
          </div>
          <div>
            <h3 className="text-base font-inter font-semibold mb-5">Number</h3>
            <p className="text-base font-inter font-semibold mb-5">
              (080) 998-34256
            </p>
            <p className="text-sm font-normal font-inter">
              Assistance hours:
              <br /> Monday - Friday 6 am to 8 pm EST
            </p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-[25px]  rounded-bl-md rounded-br-md"></div>
    </>
  );
};

export default ContactInfo;
