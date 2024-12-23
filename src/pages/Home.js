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
        </main>
      </div>
    </div>
  );
};

export default Home;
