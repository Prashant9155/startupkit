import React from "react";
import check from "../../assets/CheckSquare.png";
import paylate from "../../assets/paylate.png";
import pitch from "../../assets/pitch.png";
import account from "../../assets/account.png";
import mvp from "../../assets/mvp.png";
const data = [
  {
    title: "DEVELOP NOW, PAY LATER",
    icon: paylate,
    points: [
      "Start Development: Get started with just 20% upfront price.",
      "Flexible Payment Plans: Choose from 3, 6, or 9-month payment plans to suit your financial flow.",
      "Pay in Tranches: Manage your cash flow by spreading out payments across project milestones.",
      "Eligibility: Determined based on your project requirements and your business plan.",
      "Closure System: Seamless post-delivery payments through tranches, produiy develope plan  ensuring flexibility after project completion.",
    ],
  },
  {
    title: "PITCH TO PERFECT",
    icon: pitch,
    points: [
      "What It Does: Turn your idea into a fully developed, ready product.",
      "End-to-End Process: We manage everything from design and development to the launch.",
      "Vision Realized: We ensure the product meets your vision andd pproduct  and business goals.",
      "Full Support: You get continuous support from project management to post-launch guidance.",
      "360° Marketing: Includes complete branding and marketing services to support marketing services your product’s growth.",
    ],
  },
  {
    title: "ACCOUNTABILITY",
    icon: account,
    points: [
      "What It Does: We provide full clarity throughout the project lifecycle.",
      "Agile Documentation: Every step is documented with Agile methodology, ensuring flexibility and transparency.",
      "Clear Costs: No hidden fees – transactions come with detailed cost breakdowns from the start.",
      "Progress Tracking: Monitor your project’s progress in real-time with a dedicated dashboard.",
      "Weekly Updates: Weekly updates featuring meetings and reports to keep you informed and aligned with the project’s direction.",
    ],
  },
  {
    title: "MVP IN 15–45 DAYS",
    icon: mvp,
    points: [
      "Rapid Prototyping: Test your ideas quickly with a working MVP in hand.",
      "Fast Development: From idea to MVP in just 45 to 90 days, reducing time to market.",
      "Strategic Launch: Comprehensive launch services to see your product delivered to the market smoothly.",
      "Marketing & Distribution: We help you line up the right channels and materials for a successful launch.",
      "3 Months Free Support: Enjoy free support post-launch marketing services  right channels to resolve and improve.",
    ],
  },
];
const ChooseUs = () => {
  return (
    <div>
      <div className=" text-center mt-48 ">
        <h1 className="text-4xl mb-5 font-albert font-bold">
          Why choose StartupKit?
        </h1>
        <h2
          className="font-bold font-albert text-2xl mb-28"
          style={{
            color: "transparent",
            background: " linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          We're not just developers; we're your partners in innovation. Here's
          what sets us apart:
        </h2>
      </div>

      <div className="mx-10 mb-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        {data.map((section, index) => (
          <div
            key={index}
            style={{
              background:
                "linear-gradient(336deg, #A275DA -7.8%, #4141FA 108.37%)",
            }}
            className="bg-white rounded-lg  p-2 border  border-gray-200"
          >
            <div className="flex py-4 justify-center items-center">
              <img src={section.icon} className="w-10 h-10 items-center" />
              <h3 className="text-base capitalize font-albert font-semibold   text-white ">
                {section.title}
              </h3>
            </div>

            <ul className="space-y-5 bg-white px-4 py-10 rounded-lg">
              {section.points.map((point, i) => {
                const [highlightedText, restText] = point.split(": ");
                return (
                  <li key={i} className="text-sm flex items-start">
                    <img
                      src={check}
                      className="w-6 h-6 mr-4 flex-shrink-0"
                      alt="check"
                    />
                    <span className="font-bold ">
                      {highlightedText}:{" "}
                      <span className="font-light font-albert">{restText}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseUs;
