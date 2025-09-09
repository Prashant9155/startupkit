import { useState, useRef, useEffect } from "react";

const phases = [
  {
    id: 1,
    title: "What if I don’t have the budget to pay upfront?",
    content:
      "No problem. With our Develop Now, Pay Later plan, you can start with just 20% upfront and spread the remaining payments over flexible instalments. We also offer tailored payment plans based on your project’s needs.",
  },
  {
    id: 2,
    title: "Will you help me after the launch?",
    content:
      "Yes. We offer 3 months of free post-launch support for tweaks, improvements, and guidance. We can also continue working with you on scaling your product, improving UX, and building new features also later you can purchase AMC.",
  },
  

  {
    id: 3,
    title: "How long will it take to get my MVP?",
    content:
      "Depending on the complexity of your project, your MVP can be ready in as little as 45 days, with most projects completed within 90 days. For more complex builds, the timeline may extend to 180 days — but you’ll always have a clear roadmap and progress updates.",
  },
  

  {
    id: 4,
    title: "Do you also help with marketing?",
    content: "Absolutely. Along with your MVP and brand setup, you get a Social Media Kit with optimized profiles, content templates, and a launch strategy. We ensure you have everything you need to start building traction from day one.",},

   
  {
    id: 5,
    title: " What types of startups can use this kit?",
    content:
      "We’ve worked with over 25 startups across various industries — including edtech, ecommerce, services, and SaaS. Whether you’re pre-revenue or scaling, if you need a fast, functional product and a strong brand presence, this kit is for you.",
  },
  

  {
    id: 6,
    title: "What exactly is The Indic StartUp Kit?",
    content:
      "The Indic StartUp Kit is an all-in-one solution to take your startup from idea to market. It includes brand design, social media setup, and complete MVP development — delivered in as little as 15–45 days. We handle everything from concept to launch, so you can focus on growing your business.",
  },
];

const FAQs = () => {
  const [openId, setOpenId] = useState(1);
  // Store refs for each content panel
  const contentRefs = useRef({});

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 lg:flex lg:gap-20 lg:items-start md:py-24">
      {/* Left Side */}
      <div className="lg:flex-1 flex flex-col items-center justify-center md:items-start md:justify-center md:mb-12 mb-6 lg:mb-0">
        <div className="p-[1px] rounded-3xl bg-gradient-to-r from-[#A275DA] to-[#4141FA] w-fit mb-2">
          <p className="bg-gray-800 text-white px-4 py-1 rounded-3xl text-xs md:text-base">
            ⁉️ FAQs
          </p>
        </div>
        <h2 className="font-montserrat text-white text-3xl md:text-5xl font-bold leading-tight mb-2 ">
          Common Questions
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

export default FAQs;
