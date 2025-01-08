// Import React and Tailwind CSS
import React from "react";

const TechKit = () => {
  // Data array for the content
  const sections = [
    {
      title: "Web Based MVP",
      items: [
        "Web Based MVP",
        "CMS Landing Page",
        "Blogs",
        "App UI mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    {
      title: "App Features",
      items: [
        "Web Based MVP",
        "App Based MVP",
        "Service provider App",
        "Dashboard",
        "Scalability Features",
        "Reporting",
        "User Management",
        "Analytics",
      ],
    },
    {
      title: "Advanced Features",
      items: [
        "Tailored Features",
        "Custom Integration",
        "Advance Architecture",
        "API Support",
        "Scalability for large user base",
      ],
    },
  ];

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-gradient-to-r from-white to-blue-100">
      {/* Badge */}
      <div className="absolute top-10 left-10 bg-purple-600 text-white font-semibold px-4 py-2 rounded-full shadow-md">
        Tech Kit
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl p-4">
        {sections.map((section, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg shadow-md p-6 transition-transform duration-300 hover:scale-105 ${
              index === 1 ? "bg-gradient-to-r from-purple-50 to-blue-50" : ""
            }`}
          >
            <h3 className="text-lg font-semibold text-purple-600 mb-4">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <span className="text-purple-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechKit;
