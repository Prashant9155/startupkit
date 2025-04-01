// src/pages/blogs/CaseStudy.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import client from "../../sanityClient";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { motion } from "framer-motion";
import BlockContent from "@sanity/block-content-to-react"; // Import the Portable Text renderer

const CaseStudyDetailPage = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const [caseStudy, setCaseStudy] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Fetch case study data from Sanity
  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "caseStudy"][0]{
            _id,
            title,
            founder,
            quote,
            vision,
            sections[] {
              key,
              title,
              content, // This field is an array of block content
              list,
              "image": image.asset->url,
              slug
            }
          }`
        );
        setCaseStudy(data);
      } catch (error) {
        console.error("Error fetching case study:", error);
      }
    };
    fetchCaseStudy();
  }, []);

  // Set the active section based on URL param or default to the first section
  useEffect(() => {
    if (caseStudy) {
      if (title) {
        const section = caseStudy.sections.find(
          (sec) => sec.slug.current === title
        );
        if (section) {
          setActiveSection(section.key);
        } else {
          setActiveSection(caseStudy.sections[0]?.key);
        }
      } else {
        setActiveSection(caseStudy.sections[0]?.key);
      }
    }
  }, [title, caseStudy]);

  // Optimized scroll handler
  const scrollToSection = useCallback(
    (sectionKey) => {
      const el = document.getElementById(sectionKey);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionKey);
        navigate(`/case-study/${sectionKey}`);
        if (mobileNavOpen) setMobileNavOpen(false);
      }
    },
    [mobileNavOpen, navigate]
  );

  if (!caseStudy) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500 text-lg">Loading case study...</div>
      </div>
    );
  }

  // Navigation content to be reused in both desktop and mobile views
  const navContent = (
    <nav className="space-y-4 p-4">
      {caseStudy.sections.map((section) => (
        <button
          key={section.key}
          onClick={() => scrollToSection(section.key)}
          className={`block w-full text-left font-medium border-b pb-4 transition-colors duration-200 ${
            activeSection === section.key
              ? "text-black font-bold"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          {section.title}
        </button>
      ))}
    </nav>
  );

  // Fallback serializers (if needed) for BlockContent
  const serializers = {
    types: {
      // Add custom serializers here if needed.
    },
  };

  return (
    <div className="md:px-20 md:py-4">
      {/* Mobile Navigation Dropdown */}
      <div className="md:hidden relative m-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">Sections</h3>
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="p-2 focus:outline-none"
          >
            {mobileNavOpen ? (
              <FiChevronUp size={24} />
            ) : (
              <FiChevronDown size={24} />
            )}
          </button>
        </div>
        {mobileNavOpen && (
          <div className="mt-2 bg-white shadow rounded-md mb-4 absolute w-full z-30">
            {navContent}
          </div>
        )}
      </div>

      {/* Self-contained layout: the sidebar and main content are within a component-scoped container */}
      <div className="md:h-screen md:flex">
        {/* Sidebar using sticky positioning relative to this container */}
        <aside className="hidden md:block md:w-64 xl:w-80 md:sticky md:top-0 md:h-screen p-4 overflow-y-auto bg-white shadow">
          {navContent}
        </aside>

        {/* Main scrollable content area */}
        <main className="md:flex-1 md:overflow-y-auto p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-10"
          >
            <h2 className="text-sm text-gray-500 font-medium">
              Founder of {caseStudy.title} -{" "}
              <span className="text-gray-800">{caseStudy.founder}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:mb-11 mb-5"
          >
            <h2 className="text-lg text-gray-600 font-medium italic">
              {caseStudy.quote}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:mb-16 mb-4"
          >
            <h2 className="md:text-3xl text-xl font-bold font-montserrat text-gray-800">
              {caseStudy.vision}
            </h2>
          </motion.div>

          {caseStudy.sections.map((section) => (
            <motion.section
              key={section.key}
              id={section.key}
              className="md:mb-20 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="md:text-2xl text-lg font-bold text-gray-800 mb-7">
                {section.title}
              </h3>
              {/* Render the rich text content using BlockContent */}
              {section.content && (
                <div className="prose max-w-none mb-6">
                  <BlockContent
                    blocks={section.content}
                    serializers={serializers}
                    dataset="yourDatasetName" // replace with your dataset name if needed
                    projectId="yourProjectId"  // replace with your project ID if needed
                  />
                </div>
              )}
              {section.list && (
                <ol className="list-decimal list-inside text-lg text-gray-600 space-y-2 mb-4">
                  {section.list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}
              {section.image && (
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full rounded-lg shadow-md mt-6 h-48 md:h-80 object-cover lg:h-[35vw]"
                />
              )}
            </motion.section>
          ))}
        </main>
      </div>
    </div>
  );
};

export default CaseStudyDetailPage;
