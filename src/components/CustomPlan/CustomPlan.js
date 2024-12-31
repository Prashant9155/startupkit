import React from "react";
import { useNavigate } from "react-router-dom";
import customLogo from "../../assets/customLogo.png";

const CustomPlanCard = () => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate("/contact");
  };

  return (
    <div className="flex items-center gap-20 mb-36 px-16 justify-between bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg shadow-lg py-9 mx-44">
      {/* Left Section: Image */}
      <div className="flex-shrink-0">
        <img
          src={customLogo}
          alt="Custom Plan"
          className="w-52 h-52 object-cover"
        />
      </div>

      {/* Right Section: Text Content */}
      <div className="flex-grow">
        <h2 className="text-3xl font-bold font-albert">
          Looking for a custom plan?
        </h2>
        <p className="text-xl font-medium font-albert mt-6">
          Feels like something is missing in your plan? <br /> Let us know, we
          will add it.
        </p>
        <button
          onClick={handleContactClick} // Add the click handler
          style={{
            background:
              "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
          }}
          className="mt-6 w-60 leading-normal px-4 py-2 font-bold text-white rounded-lg shadow text-base"
        >
          Connect with us
        </button>
      </div>
    </div>
  );
};

export default CustomPlanCard;
