// src/pages/blogs/CaseStudy.js
import React from "react";
import { Link } from "react-router-dom"; // Import Link
import caseStudyData from "./caseStudyData"; // Import case study data

const CaseStudy = () => {
  return (
    <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
      {caseStudyData.map((caseStudy) => (
        <Link
          to={`/case-study/${caseStudy.id}`}
          key={caseStudy.id}
          className="overflow-hidden cursor-pointer rounded-lg"
        >
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            className="w-full h-[250px] object-cover rounded-t-lg"
          />
          <div className="mt-4">
            <h2 className="text-lg font-bold mb-3">{caseStudy.title}</h2>
            <p className="text-sm text-[#666] mb-2">{caseStudy.description}</p>
            <button className="text-[#7C4EE4] underline text-sm font-bold">
              {caseStudy.buttonText}
            </button>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CaseStudy;
