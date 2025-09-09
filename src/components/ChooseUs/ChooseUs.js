import React from "react";
import SectionHeader from "../../utils/SectionHeader";

const CARD_BG = "bg-[linear-gradient(120deg,#4241F1_0%,#000000_100%)]";

function Card({ icon = "⬤", title, body, className = "" }) {
  return (
    <div
      className={`${CARD_BG} rounded-3xl text-white p-4 sm:p-7 lg:p-8 shadow-[0_12px_50px_rgba(0,0,0,.35)] border border-white/10 ${className}`}
    >
      <div className="grid w-8 h-8 lg:h-11 lg:w-11 place-items-center rounded-full bg-white text-black text-lg shadow">
        <span aria-hidden>{icon}</span>
      </div>
      <h3 className="mt-5 text-xs sm:text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-[10px] sm:text-base text-white/80 font-light leading-relaxed">
        {body}
      </p>
    </div>
  );
}

export default function ChooseUs() {
  const items = [
    {
      icon: "⏱️",
      title: "MVP In 45–90 Days",
      body: "From idea to MVP in just 45 to 90 days, reducing time to launch fast in the competitive market.",
    },
    {
      icon: "💳",
      title: "Develop Now Pay Later",
      body: "Get started with just 20% upfront. Choose from 3, 6, 9, or 12-month payment plans to suit your cash flow.",
    },
    {
      icon: "🔗",
      title: "Pitch To Product",
      body: "We manage everything from design and development to the launch. Includes complete branding and marketing service.",
    },
    {
      icon: "🧾",
      title: "Transparency In Development",
      body: "Every step is documented with Agile methodology, ensuring flexibility and transparency.",
    },
    {
      icon: "📈",
      title: "Accountability",
      body: "No hidden fees—transparent pricing with detailed cost breakdowns from the start.",
    },
  ];

  return (
    <section className="text-white py-8">
      <div className="mx-auto max-w-7xl px-4">
        {/* header */}
        <SectionHeader
          badgeText="🔥 Why Choose Us"
          title={
            <>
              <span className="text-2xl md:text-4xl">The Indic’s</span>

              <span className="gr-text text-2xl md:text-4xl"> USP</span>
            </>
          }
          subtitle={
            <>
              <span className="text-xs md:text-base font-light text-gray-300">
                officer youth hesitation girl servant widow hurt imagine bow
                log <br />  solvestuff compare various 
                even cultivate <br/>  coward merchant get librarian
                
              </span>
            </>
          }
        />

        {/* Desktop Grid (lg+) */}
        <div
          className="hidden lg:grid mx-auto mt-4 gap-6 justify-cente font-montserrat 
                     grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-6xl"
          style={{ gridTemplateRows: "repeat(2, auto)" }}
        >
          {/* First row: 3 cards */}
          {items.slice(0, 3).map((item, i) => (
            <Card key={i} {...item} />
          ))}
          {/* Second row: 2 cards, centered */}
          <div className="col-span-3 flex justify-center gap-2 md:gap-6 w-full flex-wrap">
            {items.slice(3).map((item, i) => (
              <Card key={i + 3} {...item} className="w-[50%] lg:w-[30%]" />
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Grid (sm & md) */}
        <div className="grid lg:hidden mt-10 grid-cols-2 gap-4 md:gap-6">
          {items.map((item, i) => (
            <Card
              key={i}
              {...item}
              className={`${
                i === items.length - 1 ? "col-span-2 mx-auto w-[60%]" : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
