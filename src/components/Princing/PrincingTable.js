import React from "react";

const plans = [
  {
    badgeText: "Suitable for",
    title: "Basic",
    price: "3000 USD",
    description: "Basic Services",
    features: ["Getting started with on-the-go video messages"],
    buttonText: "Discuss your Project",
    highlight: false,
  },
  {
    badgeText: "Best for brands",
    title: "Pro",
    price: "5600 USD",
    description: "Everything in Basic, plus:",
    features: [
      "Best for brands with over 10K visitors/month and brands seeking enterprise-grade service levels",
    ],
    buttonText: "Discuss your Project",
    highlight: true,
  },
  {
    badgeText: "Power users",
    title: "Enterprise",
    price: "8000 USD",
    description: "Everything in Pro, plus:",
    features: [
      "Best for brands with 30K–100K visitors/month and video messaging Power users",
    ],
    buttonText: "Discuss your Project",
    highlight: false,
  },
];

const PricingTable = () => {
  return (
    <div className="mx-24 mt-24">
      <div className="overflow-x-auto">
        <table className="table-fixed border-collapse w-full text-center">
          <tbody>
            {/* Header Row (Badge and Plan Titles) */}
            <tr>
              <td className="py-4 px-6 font-medium w-[20%]"></td>
              {plans.map((plan, index) => (
                <td
                  key={index}
                  className={`py-4 px-6 w-1/3 text-2xl font-bold font-albert ${
                    plan.highlight ? "bg-purple-100" : "bg-white"
                  }`}
                >
                  {plan.title}
                </td>
              ))}
            </tr>

            {/* Price Row */}
            <tr>
              <td className="py-4 px-6 font-medium w-1/3"></td>
              {plans.map((plan, index) => (
                <td
                  key={index}
                  className={`py-4 px-6 w-1/3 text-lg font-albert font-bold`}
                >
                  {plan.price}
                </td>
              ))}
            </tr>

            {/* Button Row */}
            <tr>
              <td className="py-4 px-6 font-medium w-1/3"></td>
              {plans.map((plan, index) => (
                <td key={index} className="py-4 px-6 w-1/3">
                  <button
                    className={`px-4 py-2 rounded-lg font-medium w-full ${
                      plan.highlight
                        ? "text-white"
                        : "bg-white text-purple-600 shadow-md"
                    }`}
                    style={
                      plan.highlight
                        ? {
                            background:
                              "linear-gradient(275deg, #A275DA 20.68%, #4141FA 100.98%)",
                            boxShadow:
                              "0px 4.5px 6px 0px var(--Miscellaneous-Floating-Tab---Text-Selected, #007AFF)",
                          }
                        : {}
                    }
                  >
                    {plan.buttonText}
                  </button>
                </td>
              ))}
            </tr>

            {/* Description Row */}
            <tr>
              <td className="py-4 px-6 font-medium w-1/3"></td>
              {plans.map((plan, index) => (
                <td key={index} className="py-4 px-6 w-1/3 text-gray-600">
                  {plan.description}
                </td>
              ))}
            </tr>

            {/* Features Row */}
            <tr>
              <td className="py-4 px-6 font-medium w-1/3">Suitable for</td>
              {plans.map((plan, index) => (
                <td key={index} className="py-4 px-6 w-1/3 text-gray-600">
                  <div className="list-disc list-inside space-y-1">
                    {plan.features.map((feature, i) => (
                      <p key={i}>{feature}</p>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PricingTable;
