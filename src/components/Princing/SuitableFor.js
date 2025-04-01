import React from "react";

const SuitableFor = ({ pricingPlans, highlightId = "pro" }) => {
  return (
    <tr className="mt-14">
      <td
        style={{
          boxShadow:
            "-3px -3px 3px 0px rgba(0, 0, 0, 0.25) inset, 3px 3px 3px 0px rgba(0, 0, 0, 0.25) inset, 0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
        }}
        className="px-4 py-2 w-40 mt-10 text-sm bg-[#6927D2] text-white rounded-xl self-center justify-center flex items-center"
      >
        Suitable For
      </td>
      {pricingPlans?.map((plan) => (
        <td
          key={plan.id}
          className={`pr-1  font-albert font-normal text-sm text-left pl-[2rem] ${
            plan.id === highlightId ? "bg-blue-100 " : "" // Apply light blue background to the highlighted column
          }`}
          style={{
            color: plan.id === highlightId ? "#000" : "black", // Apply blue text for the highlighted column
          }}
        >
          {plan.details}
        </td>
      ))}
    </tr>
  );
};

export default SuitableFor;
