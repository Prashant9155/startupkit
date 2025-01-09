// // Sections.js
// import React, { useState } from "react";

// const KitFeature = () => {
//   const [expandedSections, setExpandedSections] = useState({});
//   const [expandedFeatures, setExpandedFeatures] = useState({});

//   const sections = [
//     {
//       id: "section1",
//       title: "Section 1",
//       details: ["Feature 1", "Feature 2", "Feature 3"],
//     },
//     {
//       id: "section2",
//       title: "Section 2",
//       details: ["Feature A", "Feature B", "Feature C"],
//     },
//     // Add more sections as needed
//   ];

//   const toggleSection = (id) => {
//     setExpandedSections((prevState) => ({
//       ...prevState,
//       [id]: !prevState[id],
//     }));
//   };

//   const toggleFeature = (index) => {
//     setExpandedFeatures((prevState) => ({
//       ...prevState,
//       [index]: !prevState[index],
//     }));
//   };

//   return (
//     <div>
//       {sections.map((section) => (
//         <div key={section.id} className="rounded-lg p-3">
//           <div
//             className="flex justify-between items-center cursor-pointer"
//             onClick={() => toggleSection(section.id)}
//           >
//             <h3 className="font-bold text-sm font-raleway mb-2 text-[#6927D2]">
//               {section.title}
//             </h3>
//             <span>
//               {expandedSections[section.id] ? (
//                 <span>
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="18"
//                     height="18"
//                     viewBox="0 0 18 18"
//                     fill="none"
//                   >
//                     <path
//                       d="M15.0233 7.14798L9.39828 12.773C9.34604 12.8253 9.284 12.8668 9.21572 12.8951C9.14743 12.9234 9.07423 12.9379 9.00031 12.9379C8.92639 12.9379 8.8532 12.9234 8.78491 12.8951C8.71662 12.8668 8.65458 12.8253 8.60234 12.773L2.97734 7.14798C2.8718 7.04243 2.8125 6.89927 2.8125 6.75001C2.8125 6.60074 2.8718 6.45759 2.97734 6.35204C3.08289 6.24649 3.22605 6.18719 3.37531 6.18719C3.52458 6.18719 3.66773 6.24649 3.77328 6.35204L9.00031 11.5798L14.2273 6.35204C14.2796 6.29978 14.3417 6.25832 14.4099 6.23004C14.4782 6.20175 14.5514 6.18719 14.6253 6.18719C14.6992 6.18719 14.7724 6.20175 14.8407 6.23004C14.909 6.25832 14.971 6.29978 15.0233 6.35204C15.0755 6.4043 15.117 6.46634 15.1453 6.53463C15.1736 6.60291 15.1881 6.6761 15.1881 6.75001C15.1881 6.82392 15.1736 6.8971 15.1453 6.96539C15.117 7.03367 15.0755 7.09571 15.0233 7.14798Z"
//                       fill="black"
//                     />
//                   </svg>
//                 </span>
//               ) : (
//                 <span>
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="18"
//                     height="18"
//                     viewBox="0 0 18 18"
//                     fill="none"
//                   >
//                     <path
//                       d="M15.0233 7.14798L9.39828 12.773C9.34604 12.8253 9.284 12.8668 9.21572 12.8951C9.14743 12.9234 9.07423 12.9379 9.00031 12.9379C8.92639 12.9379 8.8532 12.9234 8.78491 12.8951C8.71662 12.8668 8.65458 12.8253 8.60234 12.773L2.97734 7.14798C2.8718 7.04243 2.8125 6.89927 2.8125 6.75001C2.8125 6.60074 2.8718 6.45759 2.97734 6.35204C3.08289 6.24649 3.22605 6.18719 3.37531 6.18719C3.52458 6.18719 3.66773 6.24649 3.77328 6.35204L9.00031 11.5798L14.2273 6.35204C14.2796 6.29978 14.3417 6.25832 14.4099 6.23004C14.4782 6.20175 14.5514 6.18719 14.6253 6.18719C14.6992 6.18719 14.7724 6.20175 14.8407 6.23004C14.909 6.25832 14.971 6.29978 15.0233 6.35204C15.0755 6.4043 15.117 6.46634 15.1453 6.53463C15.1736 6.60291 15.1881 6.6761 15.1881 6.75001C15.1881 6.82392 15.1736 6.8971 15.1453 6.96539C15.117 7.03367 15.0755 7.09571 15.0233 7.14798Z"
//                       fill="black"
//                     />
//                   </svg>
//                 </span>
//               )}
//             </span>
//           </div>
//           <hr />
//           {expandedSections[section.id] && (
//             <ul className="space-y-2">
//               {section.details.map((detail, index) => (
//                 <li key={index} className="">
//                   <div
//                     className="flex items-center cursor-pointer"
//                     onClick={() => toggleFeature(index)}
//                   >
//                     <span className="text-purple-600 mr-2">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="15"
//                         height="14"
//                         viewBox="0 0 15 14"
//                         fill="none"
//                       >
//                         <path
//                           d="M13.6223 4.40178L6.12231 11.4018C6.05699 11.463 5.97937 11.5115 5.8939 11.5446C5.80844 11.5777 5.71681 11.5948 5.62427 11.5948C5.53173 11.5948 5.44009 11.5777 5.35463 11.5446C5.26916 11.5115 5.19154 11.463 5.12622 11.4018L1.84497 8.33928C1.77957 8.27823 1.72768 8.20576 1.69229 8.12601C1.65689 8.04625 1.63867 7.96076 1.63867 7.87443C1.63867 7.78811 1.65689 7.70262 1.69229 7.62286C1.72768 7.5431 1.77957 7.47063 1.84497 7.40959C1.91037 7.34855 1.98802 7.30012 2.07348 7.26709C2.15893 7.23405 2.25052 7.21705 2.34302 7.21705C2.43551 7.21705 2.5271 7.23405 2.61256 7.26709C2.69801 7.30012 2.77566 7.34855 2.84106 7.40959L5.62485 10.0078L12.6274 3.47318C12.7595 3.3499 12.9386 3.28064 13.1254 3.28064C13.3122 3.28064 13.4914 3.3499 13.6235 3.47318C13.7556 3.59647 13.8298 3.76368 13.8298 3.93803C13.8298 4.11238 13.7556 4.27959 13.6235 4.40287L13.6223 4.40178Z"
//                           fill="#6927D2"
//                         />
//                       </svg>
//                     </span>
//                     <span className="text-xs font-medium font-albert p-2">
//                       {detail}
//                     </span>
//                   </div>
//                   {expandedFeatures[index] && (
//                     <p className="ml-6 text-sm text-gray-600">
//                       More details about {detail}...
//                     </p>
//                   )}
//                   <hr />
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default KitFeature;

// Sections.js
import React, { useState, useEffect } from "react";
import client from "../../sanityClient";

const KitFeature = () => {
  const [sections, setSections] = useState([]);
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedFeatures, setExpandedFeatures] = useState({});

  // Fetch data from Sanity
  useEffect(() => {
    client
      .fetch('*[_type == "kitFeature"]')
      .then((data) => setSections(data))
      .catch(console.error);
  }, []);

  const toggleSection = (id) => {
    setExpandedSections((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const toggleFeature = (index) => {
    setExpandedFeatures((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  return (
    <div>
      {sections.map((section) => (
        <div key={section._id} className="rounded-lg p-3">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleSection(section._id)}
          >
            <h3 className="font-bold text-sm font-raleway mb-2 text-[#6927D2]">
              {section.title}
            </h3>
            <span>
              {expandedSections[section._id] ? (
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M15.0233 7.14798L9.39828 12.773C9.34604 12.8253 9.284 12.8668 9.21572 12.8951C9.14743 12.9234 9.07423 12.9379 9.00031 12.9379C8.92639 12.9379 8.8532 12.9234 8.78491 12.8951C8.71662 12.8668 8.65458 12.8253 8.60234 12.773L2.97734 7.14798C2.8718 7.04243 2.8125 6.89927 2.8125 6.75001C2.8125 6.60074 2.8718 6.45759 2.97734 6.35204C3.08289 6.24649 3.22605 6.18719 3.37531 6.18719C3.52458 6.18719 3.66773 6.24649 3.77328 6.35204L9.00031 11.5798L14.2273 6.35204C14.2796 6.29978 14.3417 6.25832 14.4099 6.23004C14.4782 6.20175 14.5514 6.18719 14.6253 6.18719C14.6992 6.18719 14.7724 6.20175 14.8407 6.23004C14.909 6.25832 14.971 6.29978 15.0233 6.35204C15.0755 6.4043 15.117 6.46634 15.1453 6.53463C15.1736 6.60291 15.1881 6.6761 15.1881 6.75001C15.1881 6.82392 15.1736 6.8971 15.1453 6.96539C15.117 7.03367 15.0755 7.09571 15.0233 7.14798Z"
                      fill="black"
                    />
                  </svg>
                </span>
              ) : (
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M15.0233 7.14798L9.39828 12.773C9.34604 12.8253 9.284 12.8668 9.21572 12.8951C9.14743 12.9234 9.07423 12.9379 9.00031 12.9379C8.92639 12.9379 8.8532 12.9234 8.78491 12.8951C8.71662 12.8668 8.65458 12.8253 8.60234 12.773L2.97734 7.14798C2.8718 7.04243 2.8125 6.89927 2.8125 6.75001C2.8125 6.60074 2.8718 6.45759 2.97734 6.35204C3.08289 6.24649 3.22605 6.18719 3.37531 6.18719C3.52458 6.18719 3.66773 6.24649 3.77328 6.35204L9.00031 11.5798L14.2273 6.35204C14.2796 6.29978 14.3417 6.25832 14.4099 6.23004C14.4782 6.20175 14.5514 6.18719 14.6253 6.18719C14.6992 6.18719 14.7724 6.20175 14.8407 6.23004C14.909 6.25832 14.971 6.29978 15.0233 6.35204C15.0755 6.4043 15.117 6.46634 15.1453 6.53463C15.1736 6.60291 15.1881 6.6761 15.1881 6.75001C15.1881 6.82392 15.1736 6.8971 15.1453 6.96539C15.117 7.03367 15.0755 7.09571 15.0233 7.14798Z"
                      fill="black"
                    />
                  </svg>
                </span>
              )}
            </span>
          </div>
          <hr />
          {expandedSections[section._id] && (
            <ul className="space-y-2">
              {section.details.map((detail, index) => (
                <li key={index}>
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => toggleFeature(index)}
                  >
                    <span className="text-purple-600 mr-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="14"
                        viewBox="0 0 15 14"
                        fill="none"
                      >
                        <path
                          d="M13.6223 4.40178L6.12231 11.4018C6.05699 11.463 5.97937 11.5115 5.8939 11.5446C5.80844 11.5777 5.71681 11.5948 5.62427 11.5948C5.53173 11.5948 5.44009 11.5777 5.35463 11.5446C5.26916 11.5115 5.19154 11.463 5.12622 11.4018L1.84497 8.33928C1.77957 8.27823 1.72768 8.20576 1.69229 8.12601C1.65689 8.04625 1.63867 7.96076 1.63867 7.87443C1.63867 7.78811 1.65689 7.70262 1.69229 7.62286C1.72768 7.5431 1.77957 7.47063 1.84497 7.40959C1.91037 7.34855 1.98802 7.30012 2.07348 7.26709C2.15893 7.23405 2.25052 7.21705 2.34302 7.21705C2.43551 7.21705 2.5271 7.23405 2.61256 7.26709C2.69801 7.30012 2.77566 7.34855 2.84106 7.40959L5.62485 10.0078L12.6274 3.47318C12.7595 3.3499 12.9386 3.28064 13.1254 3.28064C13.3122 3.28064 13.4914 3.3499 13.6235 3.47318C13.7556 3.59647 13.8298 3.76368 13.8298 3.93803C13.8298 4.11238 13.7556 4.27959 13.6235 4.40287L13.6223 4.40178Z"
                          fill="#6927D2"
                        />
                      </svg>
                    </span>
                    <span className="text-xs font-medium font-albert p-2">
                      {detail.featureTitle}
                    </span>
                  </div>
                  {expandedFeatures[index] && (
                    <p className="ml-6 text-sm text-gray-600">
                      {detail.featureDetails}
                    </p>
                  )}
                  <hr />
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default KitFeature;
