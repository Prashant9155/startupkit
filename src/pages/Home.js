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

const Home = () => {
  return (
    <div>
      <Header />
      <div className="">
        <Navbar />
        <main className="mt-20">
          <Intro />
          <Kits />
          <TrustedBy />
          <Featured />
          <StartUpKit />
          <StartupIdeaUI />
          <ChooseUs />
          <Industries />
          <OurWorks />
          <OurToolkit />
          <Testimonials />
          <Princing />
        </main>
      </div>
    </div>
  );
};

export default Home;
