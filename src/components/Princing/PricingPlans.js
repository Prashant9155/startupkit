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
  const [expandedSections, setExpandedSections] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedFeatures, setExpandedFeatures] = useState({});
  const navigate = useNavigate();

  // Fetch data from Sanity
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

  // const toggleSection = (id) => {
  //   setExpandedSections((prevState) => ({
  //     ...prevState,
  //     [id]: !prevState[id],
  //   }));
  // };

  // const toggleFeature = (index) => {
  //   setExpandedFeatures((prevState) => ({
  //     ...prevState,
  //     [index]: !prevState[index],
  //   }));
  // };

  if (loading) return <p></p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="mx-5 max-w-md mt-8 block md:hidden ">
      {/* Dropdown */}
      <div
        style={{ boxShadow: "0px 6px 8px 0px rgba(0, 0, 0, 0.25)" }}
        className="rounded-md overflow-hidden p-3"
      >
        <span className="text-[#666] font-raleway text-xs font-medium">
          Choose your plan
        </span>

        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setExpanded(!expanded)}
          // style={{ boxShadow: "0px 6px 8px 0px rgba(0, 0, 0, 0.25)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <img
              src={
                selectedPlan === "basic"
                  ? i1
                  : selectedPlan === "enterprise"
                  ? i2
                  : i3
              }
              className="w-8 h-8"
            />
            <span className="font-bold text-sm font-raleway">
              {currentPlan?.name || "Select a plan"}
            </span>
          </div>
          <span>{expanded ? "▲" : "▼"}</span>
        </div>
        {expanded && (
          <ul>
            {plans.map((plan) => {
              const planIcon =
                plan.name.toLowerCase() === "basic"
                  ? i1
                  : plan.name.toLowerCase() === "enterprise"
                  ? i2
                  : i3;

              return (
                <li
                  key={plan._id}
                  className={`mt-5 cursor-pointer flex items-center gap-4 hover:text-[#6927D2] ${
                    selectedPlan === plan.id
                      ? "text-[#6927D2] font-semibold"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setExpanded(false);
                  }}
                >
                  <img src={planIcon} alt={plan.name} className="w-8 h-8" />
                  <span>{plan.name}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Plan Details */}
      {currentPlan && (
        <div
          className="mt-9 mb-6 flex justify-between items-center rounded-lg p-4"
          style={{ boxShadow: "4px 4px 10px 0px rgba(105, 39, 210, 0.80)" }}
        >
          <div>
            <span className="bg-[#F5F5F5] rounded-lg text-xs px-4 py-1 mb-1">
              Plan
            </span>
            <h2 className="font-bold text-sm font-albert mb-2 mt-2">
              {currentPlan.name}
            </h2>
            <p className="text-[9px] mb-2">{currentPlan.description}</p>
      <p className="font-semibold text-sm font-albert">
  {/* 🇮🇳 India (uncomment to use) */}
  {/* {currentPlan?.priceIndia || currentPlan?.price} */}
  {/* 🌍 Outside India – currently active */}
  {currentPlan?.priceOutsideIndia || currentPlan?.price}
</p>
          </div>

          <img src={wallet} className="w-20 h-20" />
        </div>
      )}

      <KitFeature />

      <div className="mt-16 flex md:hidden justify-center text-white">
        <button
          className="py-2 px-3 rounded-md"
          onClick={() => navigate("/contact")}
          style={{
            background: "linear-gradient(272deg, #A275DA 0%, #4141FA 104.62%)",
          }}
        >
          Discuss your Project
        </button>
      </div>
    </div>
  );
}
