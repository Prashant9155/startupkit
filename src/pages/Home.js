// src/pages/Home.jsx
import React, { useState } from "react";
import Intro from "../components/hero/Intro"; // keep eager: above-the-fold

// Eager sections (no lazy/Suspense)
import Kits from "../components/Kits/Kits";
import TrustedBy from "../components/TrustedBy/TrustedBy";
import Featured from "../components/Featured/Featured";
import StartUpKit from "../components/StartUpKit/StartUpKit";
import StartupIdeaUI from "../components/StartupIdeaUI/StartupIdeaUI";
import ChooseUs from "../components/ChooseUs/ChooseUs";
import Industries from "../components/Industries/Industries";
import OurWorks from "../components/OurWork/OurWork";
import OurToolkit from "../components/OurToolkit/OurToolkit";
import Testimonials from "../components/Testimonials/Testimonials";
import Princing from "../components/Princing/Princing";
import CustomPlanCard from "../components/CustomPlan/CustomPlan";
import Process from "../components/Process/Process";
import AboutUs from "../components/AboutUs/AboutUs";
import FAQ from "../components/FAQ/FAQ";
import BookCall from "../components/BookCall/BookCall";
import CalenderInd from "../utils/CalenderInd";
import bg from "../asset/bg.svg";
import bg2 from "../asset/bg2.svg";
import bg3 from "../asset/bg3.svg";
import TrustSection from "../components/hero/TrustSection";
import TrustedBrands from "../components/hero/TrustedBrands";
import PortfolioShowcase from "../components/whatWeDo/PortfolioShowcase";
import ProductivityCTA from "../components/productivity/ProductivityCTA";
import FoundersCarousel from "../components/founders/FoundersCarousel";
import ResultsCarousel from "../components/results/ResultsCarousel";
import ProcessAccordion from "../components/home/ProcessAccordion";
import TeamSection from "../components/home/TeamSection";
import FAQs from "../components/home/FAQs";
import Productivity from "../components/home/Productivity";

export default function Home() {
  return (
    <div>
      <main className="">
        <div
          className=" flex flex-col items-center md:justify-center"
          // style={{ backgroundImage: `url(${bg})` }}
        >
          <Intro />
          <TrustSection />
        </div>
        <TrustedBrands />

        <div
          className="min-h-screen bg-cover bg-center"
          style={{ backgroundImage: `url(${bg2})` }}
        >
          <PortfolioShowcase />

          <ProductivityCTA />
          <ChooseUs />
        </div>
        <div
          className="min-h-screen bg-cover bg-center"
          style={{ backgroundImage: `url(${bg3})` }}
        >
          <FoundersCarousel />
          <ResultsCarousel />
        </div>
        <ProcessAccordion />
        <TeamSection />
        <FAQs />
        <Productivity />
        {/* <StartUpKit />
        <StartupIdeaUI />
        <ChooseUs />
        <Industries />
        <OurWorks />
        <OurToolkit />
        <Testimonials />
        <Princing />
        <CustomPlanCard />
        <Process />
        <AboutUs />
        <FAQ />
        <BookCall />
        <CalenderInd /> */}
      </main>
    </div>
  );
}

// // src/pages/Home.jsx
// import React, { lazy, Suspense } from "react";
// import Intro from "../components/Intro"; // keep eager: above-the-fold

// // Lazy sections (each becomes its own chunk)
// const Kits            = lazy(() => import("../components/Kits/Kits"));
// const TrustedBy       = lazy(() => import("../components/TrustedBy/TrustedBy"));
// const Featured        = lazy(() => import("../components/Featured/Featured"));
// const StartUpKit      = lazy(() => import("../components/StartUpKit/StartUpKit"));
// const StartupIdeaUI   = lazy(() => import("../components/StartupIdeaUI/StartupIdeaUI"));
// const ChooseUs        = lazy(() => import("../components/ChooseUs/ChooseUs"));
// const Industries      = lazy(() => import("../components/Industries/Industries"));
// const OurWorks        = lazy(() => import("../components/OurWork/OurWork"));
// const OurToolkit      = lazy(() => import("../components/OurToolkit/OurToolkit"));
// const Testimonials    = lazy(() => import("../components/Testimonials/Testimonials"));
// const Princing        = lazy(() => import("../components/Princing/Princing"));
// const CustomPlanCard  = lazy(() => import("../components/CustomPlan/CustomPlan"));
// const Process         = lazy(() => import("../components/Process/Process"));
// const AboutUs         = lazy(() => import("../components/AboutUs/AboutUs"));
// const FAQ             = lazy(() => import("../components/FAQ/FAQ"));
// const BookCall        = lazy(() => import("../components/BookCall/BookCall"));
// // const Calender        = lazy(() => import("../utils/Calender"))
// const CalenderInd     = lazy(() => import("../utils/CalenderInd"))

// // Tiny fallback that won’t hurt LCP
// const SectionFallback = () => (
//   <div className="px-4 py-10 text-center text-sm text-gray-400"></div>
// );

// // Viewport deferrer (import if you created it; otherwise this inline is fine)
// function DeferOnView({ children, rootMargin = "200px" }) {
//   const [show, setShow] = React.useState(false);
//   const ref = React.useRef(null);

//   React.useEffect(() => {
//     if (!ref.current || show) return;
//     const io = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setShow(true);
//           io.disconnect();
//         }
//       },
//       { rootMargin }
//     );
//     io.observe(ref.current);
//     return () => io.disconnect();
//   }, [show, rootMargin]);

//   return <div ref={ref}>{show ? children : null}</div>;
// }

// export default function Home() {
//   return (
//     <div>
//       <main className="mt-4 md:mt-2">
//         <Intro />
//         <Suspense fallback={<SectionFallback />}>
//           <DeferOnView><Kits /></DeferOnView>
//           <DeferOnView><TrustedBy /></DeferOnView>
//           <DeferOnView><Featured /></DeferOnView>
//           <DeferOnView><StartUpKit /></DeferOnView>
//           <DeferOnView><StartupIdeaUI /></DeferOnView>
//           <DeferOnView><ChooseUs /></DeferOnView>
//           <DeferOnView><Industries /></DeferOnView>
//           <DeferOnView><OurWorks /></DeferOnView>
//           <DeferOnView><OurToolkit /></DeferOnView>
//           <DeferOnView><Testimonials /></DeferOnView>
//           <DeferOnView><Princing /></DeferOnView>
//           <DeferOnView><CustomPlanCard /></DeferOnView>
//           <DeferOnView><Process /></DeferOnView>
//           <DeferOnView><AboutUs /></DeferOnView>
//           <DeferOnView><FAQ /></DeferOnView>
//           <DeferOnView rootMargin="0px"><BookCall /></DeferOnView>
//           <DeferOnView rootMargin="100px"><CalenderInd /></DeferOnView>
//         </Suspense>
//       </main>
//     </div>
//   );
// }
