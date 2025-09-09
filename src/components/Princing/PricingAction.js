import React from "react";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const PricingAction = ({ pricingPlans, highlightId = "pro" }) => {

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  }

  return (
    <tr>
      <td className="p-4 text-white">Action</td>
      {pricingPlans?.map((plan) => (
        <td
          key={plan.id}
          className={`text-left pl-[2rem] ${
            plan.id === highlightId ? "bg-blue-100" : ""
          }`}
        >
          <a
            // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleScheduleClick}
          >
            <button
              className={`px-4 py-2 mb-8 font-bold text-sm rounded-lg transition ${
                plan.id === highlightId
                  ? "text-white"
                  : "bg-white text-purple-600 border border-white"
              }`}
              style={
                plan.id === highlightId
                  ? {
                      background:
                        "linear-gradient(275deg, #A275DA 20.68%, #4141FA 100.98%)",
                      boxShadow: "0px 4.5px 6px rgba(0, 122, 255, 0.5)",
                    }
                  : {
                      boxShadow: "0px 4.5px 6px rgba(0, 0, 0, 0.25)",
                      color: "transparent",
                      background:
                        "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }
              }
            >
              {plan.buttonText}
            </button>
          </a>
        </td>
      ))}
    </tr>
  );
};

export default PricingAction;
