import React from "react";
import { useLocation } from "react-router-dom"; // to access passed props

const CaseStudyDetail = () => {
  const location = useLocation();
  const { title, description, image } = location.state;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">{title}</h1>
      <img
        src={image}
        alt={title}
        className="w-full object-cover rounded-xl mb-6"
      />
      <p className="text-lg text-[#666]">{description}</p>
      <div className="mt-8">
        <button className="bg-[#7C4EE4] text-white px-4 py-2 rounded-lg">
          Go Back
        </button>
      </div>
    </div>
  );
};

export default CaseStudyDetail;
