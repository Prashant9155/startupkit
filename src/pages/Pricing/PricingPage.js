import React from "react";
import PriceList from "./PriceList";
import TrustedBy from "../../components/TrustedBy/TrustedBy";
import Princing from "../../components/Princing/Princing";
import CustomPlanCard from "../../components/CustomPlan/CustomPlan";
import FAQ from "../../components/FAQ/FAQ";

const PricingPage = () => {
  return (
    <div className="md:mt-12  mt-4">
      <PriceList />
      <div className="hidden md:block">
        <TrustedBy />
      </div>
      <Princing />
      <CustomPlanCard />
      <FAQ />
    </div>
  );
};

export default PricingPage;