import React from "react";
import PriceList from "./PriceList";
import TrustedBy from "../../components/TrustedBy/TrustedBy";
import Princing from "../../components/Princing/Princing";
import CustomPlanCard from "../../components/CustomPlan/CustomPlan";
import FAQ from "../../components/FAQ/FAQ";
import ProductivityCTA from "../../components/productivity/ProductivityCTA";
import FAQs from "../../components/home/FAQs";
import Productivity from "../../components/home/Productivity";

const PricingPage = () => {
  return (
    <div className="">
      <PriceList />
      <ProductivityCTA />
      <Princing />
      <Productivity />
      <FAQs />
    </div>
  );
};

export default PricingPage;