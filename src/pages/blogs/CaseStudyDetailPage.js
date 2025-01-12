import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import caseStudyData from "./caseStudyData";

const CaseStudyDetailPage = () => {
  const { id } = useParams(); // Get case study id from URL
  const [activeSection, setActiveSection] = useState(null); // Track the active section

  const caseStudy = caseStudyData.find((item) => item.id === parseInt(id)); // Find the case study by id

  // If caseStudy exists, initialize activeSection to the first section
  const sections = caseStudy ? Object.keys(caseStudy.sections) : [];

  useEffect(() => {
    if (sections.length > 0 && !activeSection) {
      setActiveSection(sections[0]);
    }
  }, [sections, activeSection]);

  // Handle scroll to update active tab dynamically
  useEffect(() => {
    if (!caseStudy) return;

    const handleScroll = () => {
      let currentSection = sections[0];
      sections.forEach((key) => {
        const section = document.getElementById(key);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = key;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [caseStudy, sections]);

  if (!caseStudy) {
    return <div>Case Study not found.</div>;
  }

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId); // Update the active section when clicked
  };

  return (
    <div className="md:mx-32 md:mt-14">
      {/* Case Study Header */}
      <div className="md:mb-10">
        <h2>
          <span className="text-[#999] font-medium text-[11px] font-albert">
            Founder of {caseStudy.case}-{" "}
          </span>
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

      <div className="md:mb-24">
        <h2 className="text-[#333] font-raleway text-4xl font-bold">
          {caseStudy.vision}
        </h2>
      </div>

      {/* Two-Column Layout */}
      <div className="md:flex">
        {/* Left Tab Navigation */}
        <aside className="md:w-1/4 md:pr-8 sticky top-20">
          <nav className="space-y-4">
            {sections.map((key) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                className={`font-medium block ${
                  activeSection === key
                    ? "text-black font-bold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {caseStudy.sections[key].title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Right Content */}
        <main className="md:w-3/4">
          {sections.map((key) => (
            <section id={key} key={key} className="mb-24">
              <h3 className="text-[#333] text-2xl font-bold md:mb-7 font-raleway">
                {caseStudy.sections[key].title}
              </h3>
              {caseStudy.sections[key].content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#666] text-lg font-raleway mb-4"
                >
                  {paragraph}
                </p>
              ))}
              {caseStudy.sections[key].list && (
                <ol className="list-decimal list-inside font-raleway text-[#666] text-lg space-y-2">
                  {caseStudy.sections[key].list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}
              {caseStudy.sections[key].image && (
                <img
                  src={caseStudy.sections[key].image}
                  alt="Case Study"
                  className="w-full rounded-lg shadow-md mt-6"
                />
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};

export default CaseStudyDetailPage;
