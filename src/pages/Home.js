import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Header from "../components/Header/Header";
import Intro from "../components/Intro";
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
import Footer from "../components/Footer/Footer";
import OneStopKit from "../components/Kits/OneStopKit";

const Home = () => {
  return (
    <div>
      <div className="">
        <main className="mt-8 md:mt-6">
          <Intro />
          <Kits />
          {/* <TrustedBy /> */}
          {/* <Featured /> */}
          {/* <StartUpKit /> */}
          {/* <StartupIdeaUI />
          <ChooseUs />
          <Industries />
          <OurWorks />
          <OurToolkit />
          <Testimonials />
          <Princing />
          <CustomPlanCard />
          <Process />
          <AboutUs />
          <FAQ /> */}
          {/* <BookCall /> */}
        </main>
      </div>
    </div>
  );
};

export default Home;
