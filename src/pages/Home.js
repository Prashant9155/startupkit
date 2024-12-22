import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Header from "../components/Header/Header";
import Intro from "../components/Intro";
import Kits from "../components/Kits/Kits";
import TrustedBy from "../components/TrustedBy/TrustedBy";
import Featured from "../components/Featured/Featured";
import StartUpKit from "../components/StartUpKit/StartUpKit";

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
        </main>
      </div>
    </div>
  );
};

export default Home;
