// src/pages/Home.jsx
import React, { lazy, Suspense } from "react";
import Intro from "../components/Intro"; // keep eager: above-the-fold

// Lazy sections (each becomes its own chunk)
const Kits            = lazy(() => import("../components/Kits/Kits"));
const TrustedBy       = lazy(() => import("../components/TrustedBy/TrustedBy"));
const Featured        = lazy(() => import("../components/Featured/Featured"));
const StartUpKit      = lazy(() => import("../components/StartUpKit/StartUpKit"));
const StartupIdeaUI   = lazy(() => import("../components/StartupIdeaUI/StartupIdeaUI"));
const ChooseUs        = lazy(() => import("../components/ChooseUs/ChooseUs"));
const Industries      = lazy(() => import("../components/Industries/Industries"));
const OurWorks        = lazy(() => import("../components/OurWork/OurWork"));
const OurToolkit      = lazy(() => import("../components/OurToolkit/OurToolkit"));
const Testimonials    = lazy(() => import("../components/Testimonials/Testimonials"));
const Princing        = lazy(() => import("../components/Princing/Princing"));
const CustomPlanCard  = lazy(() => import("../components/CustomPlan/CustomPlan"));
const Process         = lazy(() => import("../components/Process/Process"));
const AboutUs         = lazy(() => import("../components/AboutUs/AboutUs"));
const FAQ             = lazy(() => import("../components/FAQ/FAQ"));
const BookCall        = lazy(() => import("../components/BookCall/BookCall"));

// Tiny fallback that won’t hurt LCP
const SectionFallback = () => (
  <div className="px-4 py-10 text-center text-sm text-gray-400"></div>
);

// Viewport deferrer (import if you created it; otherwise this inline is fine)
function DeferOnView({ children, rootMargin = "200px" }) {
  const [show, setShow] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!ref.current || show) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show, rootMargin]);

  return <div ref={ref}>{show ? children : null}</div>;
}

export default function Home() {
  return (
    <div>
      <main className="mt-4 md:mt-2">
        {/* Above-the-fold */}
        <Intro />

        {/* Below-the-fold (lazy + defer + tiny fallback) */}
        <Suspense fallback={<SectionFallback />}>
          <DeferOnView><Kits /></DeferOnView>
          <DeferOnView><TrustedBy /></DeferOnView>
          <DeferOnView><Featured /></DeferOnView>
          <DeferOnView><StartUpKit /></DeferOnView>
          <DeferOnView><StartupIdeaUI /></DeferOnView>
          <DeferOnView><ChooseUs /></DeferOnView>
          <DeferOnView><Industries /></DeferOnView>
          <DeferOnView><OurWorks /></DeferOnView>
          <DeferOnView><OurToolkit /></DeferOnView>
          <DeferOnView><Testimonials /></DeferOnView>
          <DeferOnView><Princing /></DeferOnView>
          <div className="my-8" />
          <DeferOnView><CustomPlanCard /></DeferOnView>
          <DeferOnView><Process /></DeferOnView>
          <DeferOnView><AboutUs /></DeferOnView>
          <DeferOnView><FAQ /></DeferOnView>
          <DeferOnView rootMargin="0px"><BookCall /></DeferOnView>
        </Suspense>
      </main>
    </div>
  );
}
