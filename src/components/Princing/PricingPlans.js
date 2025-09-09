import React, { useState, useEffect } from "react";
import client from "../../sanityClient";
import KitFeature from "./KitFeature";
import { useNavigate } from "react-router-dom";
import i1 from "../../assets/basic.svg";
import i2 from "../../assets/enter.svg";
import i3 from "../../assets/pro.svg";
import wallet from "../../assets/wallet.svg";

export default function PricingPlans() {
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("basic");
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const plansData = await client.fetch(`*[_type == "plan"]`);
        setPlans(plansData);
        setLoading(false);
      } catch (err) {
        setError("Failed to load data from Sanity.");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const currentPlan = plans.find((plan) => plan.id === selectedPlan);

  if (loading)
    return (
      <div className="py-8 text-center text-gray-50">Loading...</div>
    );
  if (error)
    return (
      <div className="py-8 text-center text-red-500">{error}</div>
    );

  return (
    <div className="mx-auto max-w-md mt-8 block md:hidden ">
      {/* Dropdown */}
      <div
        style={{ boxShadow: "0px 6px 8px 0px rgba(0, 0, 0, 0.10)" }}
        className="rounded-lg overflow-hidden m-2 p-2 bg-gray-950"
      >
        <span className="text-gray-50 font-raleway text-xs font-medium mb-2 block">
          Choose your plan
        </span>
        <div
          className="flex justify-between items-center cursor-pointer border border-gray-200 rounded-lg px-3 py-2 bg-gray-50"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-center gap-2">
            <img
              src={
                selectedPlan === "basic"
                  ? i1
                  : selectedPlan === "enterprise"
                  ? i2
                  : i3
              }
              className="w-8 h-8"
              alt=""
            />
            <span className="font-bold text-sm font-raleway">
              {currentPlan?.name || "Select a plan"}
            </span>
          </div>
          <span className="text-lg">{expanded ? "▲" : "▼"}</span>
        </div>
        {expanded && (
          <ul className="mt-2 bg-white rounded-lg shadow border border-gray-100">
            {plans
              .filter((plan) => plan.id !== selectedPlan)
              .map((plan) => {
                const planIcon =
                  plan.name.toLowerCase() === "basic"
                    ? i1
                    : plan.name.toLowerCase() === "enterprise"
                    ? i2
                    : i3;
                return (
                  <li
                    key={plan._id}
                    className="py-3 px-4 cursor-pointer flex items-center gap-3 hover:bg-blue-50 transition"
                    onClick={() => {
                      setSelectedPlan(plan.id);
                      setExpanded(false);
                    }}
                  >
                    <img src={planIcon} alt={plan.name} className="w-7 h-7" />
                    <span className="font-medium text-sm">{plan.name}</span>
                  </li>
                );
              })}
          </ul>
        )}
      </div>

      {/* Plan Details */}
      {currentPlan && (
        <div
          className="mt-7 mb-6 flex justify-between items-center rounded-lg p-2 m-2 bg-gray-950"
          style={{ boxShadow: "0px 4px 12px 0px rgba(105, 39, 210, 0.10)" }}
        >
          <div>
            <span className="bg-gray-600 text-gray-50 rounded-lg text-xs px-4 py-1 mb-1 inline-block">
              Plan
            </span>
            <h2 className="font-bold text-base font-albert mb-2 mt-2 text-gray-50">
              {currentPlan.name}
            </h2>
            <p className="text-xs mb-2 text-gray-300">
              {currentPlan.description}
            </p>
            <p className="font-semibold text-base font-albert gr-text">
              {currentPlan?.priceOutsideIndia || currentPlan?.price}
              <span className="ml-1 text-sm text-gray-50">
                {currentPlan?.currencyOutsideIndia || ""}
              </span>
            </p>
          </div>
          <img src={wallet} className="w-16 h-16" alt="" />
        </div>
      )}

      <KitFeature />

      <div className="mt-12 flex md:hidden justify-center">
        <a
          className="py-2 px-5 rounded-md font-bold text-white"
          // href= "https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
          href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
          style={{
            background: "linear-gradient(272deg, #A275DA 0%, #4141FA 104.62%)",
          }}
        >
          Discuss your Project
        </a>
      </div>
    </div>
  );
}
