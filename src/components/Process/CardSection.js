import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { urlFor } from "../../sanityClient";
import plus from "../../assets/plus.png";
import minus from "../../assets/plus.png";

const CardsSection = () => {
  const [data, setData] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null); // State to track expanded card

  useEffect(() => {
    client
      .fetch('*[_type == "processStep"] | order(order asc)') // Sort by 'order' field in ascending order
      .then((cards) => setData(cards))
      .catch((err) => console.error("Error fetching data: ", err));
  }, []);

  // Toggle function to show/hide the description and image
  const toggleDescription = (index) => {
    if (selectedCard === index) {
      setSelectedCard(null); // Collapse the description if it's already selected
    } else {
      setSelectedCard(index); // Expand the description and hide the image
    }
  };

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
      <div className="md:flex grid grid-cols-2 md:flex-wrap md:justify-end justify-start gap-8 md:gap-[40px] md:p-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-start shadow-md bg-white w-36 h-44 md:w-[270px] md:h-[290px] rounded-3xl py-2 md:py-6 md:px-4 px-2"
          >
            <div className="flex items-center mb-3 md:mb-0 justify-center py-3 w-6 h-5 md:w-8 md:h-8 rounded-full bg-[#6927D2] text-xs md:text-xl font-bold text-white">
              {index + 1}
            </div>
            <div className="text-center">
              {/* Only show image if the card is not selected */}
              {selectedCard !== index && (
                <div className="flex justify-center">
                  <img
                    src={urlFor(item.image).width(500).url()} // Using urlFor to build the correct image URL
                    alt={item.title}
                    className="md:w-32 md:h-32 w-16 h-16"
                  />
                </div>
              )}
              <p className="md:text-xl text-xs font-bold md:mb-4 mb-2 text-center">
                {item.title}
              </p>
              {/* Show description if the card is selected */}
              {selectedCard === index && (
                <div className="w-full mt-4">
                  <p className="md:text-sm text-xs text-gray-700">
                    {item.description}
                  </p>
                </div>
              )}
              {/* Toggle the description */}
              <div
                onClick={() => toggleDescription(index)} // Toggle description visibility on click
                className="cursor-pointer"
                style={{
                  transition: "transform 0.3s", // Smooth transition for the icon
                  marginTop: selectedCard === index ? "20px" : "0", // Add margin when description is visible
                }}
              >
                {/* Change icon to minus or rotate it when expanded */}
                <img
                  src={selectedCard === index ? minus : plus} // Switch to minus icon when expanded
                  className={`md:w-11 md:h-11 w-6 h-6 transform ${
                    selectedCard === index ? "rotate-45" : ""
                  }`} // Rotate icon when expanded
                  alt="Toggle Icon"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsSection;
