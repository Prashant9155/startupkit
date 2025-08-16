import React, { useState, useEffect } from "react";
import client from "../../sanityClient"; // Ensure this path is correct based on your setup

const FAQ = () => {
  // State to hold the FAQ data
  const [faqData, setFaqData] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Fetch FAQ data from Sanity
  useEffect(() => {
    client
      .fetch(
        `*[_type == "faq"]{
          question,
          answer
        }`
      )
      .then((data) => setFaqData(data))
      .catch((error) => console.error(error));
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="md:mx-60 mx-5 md:mt-36 mt-32">
      <h2 className="md:text-4xl text-xl font-bold font-albert text-center md:mb-8 mb-10">
        Frequently Asked Questions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
        {faqData.map((faq, index) => (
          <div
            key={index}
            style={{
              boxShadow:
                "0px 18.417px 24.556px -11.05px rgba(149, 149, 149, 0.25)",
              position: "relative",
            }}
            className={`md:p-4 p-2 ${
              activeIndex === index ? "bg-white" : "bg-white"
            }`}
          >
            <div
              className="flex items-center cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <span
                className={`text-2xl ${
                  activeIndex === index ? "text-[#6927D2]" : "text-gray-500"
                } md:mr-11 mr-5`}
              >
                {activeIndex === index ? "-" : "+"}
              </span>
              <h3 className="md:text-lg text-sm font-semibold font-albert">
                {faq.question}
              </h3>
            </div>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out`}
              style={{
                maxHeight: activeIndex === index ? "500px" : "0",
                paddingTop: activeIndex === index ? "16px" : "0",
                paddingBottom: activeIndex === index ? "16px" : "0",
              }}
            >
              {activeIndex === index && (
                <p className="md:ml-14 md:text-sm text-xs text-[#363049] font-normal font-inter">
                  {faq.answer}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
