import { useState, useRef, useEffect } from "react";

const phases = [
  {
    id: 1,
    title: "Discovery Phase",
    content:
      "We start with a discovery call to deeply understand your idea, target market, and goals. This includes signing an NDA, conducting competitor research, and setting up the required tools & technologies for smooth collaboration.",
  },
  {
    id: 2,
    title: "Planning Phase",
    content:
      "We define the project roadmap, milestones, and timelines. This stage covers feature prioritization, resource allocation, and technical architecture to ensure the project is strategically aligned with your business objectives.",
  },
  {
    id: 3,
    title: "Design Phase",
    content:
      "Our design team creates wireframes, UI/UX prototypes, and visual assets. We ensure your product is intuitive, engaging, and aligned with your brand identity before moving to development.",
  },
  {
    id: 4,
    title: "Development Phase",
    content:
      "We bring your product to life using agile development sprints. The focus is on building scalable, high-performance code with continuous updates so you can track progress in real time.",
  },
  {
    id: 5,
    title: "Testing Phase",
    content:
      "Quality assurance is carried out through rigorous manual and automated testing. We check for bugs, performance issues, security vulnerabilities, and ensure everything works seamlessly across devices.",
  },
  {
    id: 6,
    title: "Deployment Phase",
    content:
      "Your product is deployed to the live environment with all configurations optimized. This phase includes app store publishing, hosting setup, and post-launch monitoring to ensure a smooth go-live.",
  },
  {
    id: 7,
    title: "Maintenance Phase",
    content:
      "After launch, we provide ongoing support, updates, and improvements. From performance optimization to new feature additions, we make sure your product keeps evolving with market needs.",
  },
];

const ProcessAccordion = () => {
  const [openId, setOpenId] = useState(1);
  // Store refs for each content panel
  const contentRefs = useRef({});

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pb-8 lg:flex lg:gap-20 lg:items-start md:py-24">
      {/* Left Side */}
      <div className="lg:flex-1 flex flex-col items-center md:items-start md:mb-12 mb-6 lg:mb-0 font-poppins">
        <div className="p-[0.50px] rounded-3xl bg-gradient-to-r from-[#A275DA] to-[#4141FA] w-fit mb-4">
          <p className="bg-black text-white px-4 py-1 rounded-3xl text-xs md:text-sm">
            ⚙️ Our Process
          </p>
        </div>
        <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-xl text-center md:text-start">
          This Is What We Follow When You Work With{" "}
          <span className="gr-text">Indic Lancers</span>
        </h2>
        <p className="text-gray-400 text-sm">
          Haven’t found what you’re looking for?{" "}
          <a href="#" className="gr-text underline">
            Contact us
          </a>
        </p>
      </div>

      {/* Right Side Accordion */}
      <div className="lg:flex-1">
        <div className="space-y-4 md:space-y-0">
          {phases.map(({ id, title, content }) => {
            const isOpen = openId === id;
            const maxHeight = isOpen
              ? contentRefs.current[id]?.scrollHeight + 16
              : 0; // 16px padding margin bottom approx

            return (
              <div
                key={id}
                className="rounded-lg md:px-6 md:py-4 cursor-pointer select-none bg-transparent font-montserrat"
              >
                <div
                  className="flex justify-between items-center"
                  onClick={() => toggle(id)}
                >
                  <h3
                    className={`text-white font-bold text-sm md:text-lg ${
                      isOpen ? "text-purple-600/80" : "hover:text-purple-600/80"
                    }`}
                  >
                    {id}. {title}
                  </h3>
                  <div className={`text-white text-2xl select-none font-bold ${isOpen ? "" : "hover:text-purple-600/80"}`}>
                    {isOpen ? "−" : "+"}
                  </div>
                </div>

                {/* Animated content panel */}
                <div
                  ref={(el) => (contentRefs.current[id] = el)}
                  className="overflow-hidden transition-max-height duration-500 ease-in-out text-gray-400 text-xs md:text-sm leading-relaxed"
                  style={{ maxHeight: maxHeight ? maxHeight : 0 }}
                >
                  {content && <p className="mt-3">{content}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProcessAccordion;
