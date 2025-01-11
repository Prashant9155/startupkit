// src/pages/blogs/CaseStudyDetail.js
import React from "react";
import { useParams } from "react-router-dom";
import caseStudyData from "./caseStudyData";

const CaseStudyDetailPage = () => {
  const { id } = useParams(); // Get case study id from URL
  const caseStudy = caseStudyData.find((item) => item.id === parseInt(id)); // Find the case study by id

  if (!caseStudy) {
    return <div>Case Study not found.</div>;
  }

  return (
    <div className="md:mx-32  md:mt-14">
      <div className="md:mb-10">
        <h2>
          <span className="text-[#999] font-medium text-[11px] font-albert">
            Founder of {caseStudy.case}-{" "}
          </span>{" "}
          <span className="text-[#333] font-medium font-albert">
            {caseStudy.founder}
          </span>
        </h2>
      </div>

      <div className="md:mb-11">
        <h2 className="text-[#666] font-raleway font-medium md:text-lg">
          {caseStudy.quote}
        </h2>
      </div>

      <div className="mb-24">
        <h2 className="text-[#333] font-raleway text-4xl font-bold">
          {caseStudy.title}
        </h2>
      </div>
    </div>
  );
};

export default CaseStudyDetailPage;
