import React from "react";

const SocialKitRow = ({ pricingPlans, highlightId = "pro" }) => {
  return (
    <tr className="mt-14 items-center">
      <td
        style={{
          boxShadow:
            "-3px -3px 3px 0px rgba(0, 0, 0, 0.25) inset, 3px 3px 3px 0px rgba(0, 0, 0, 0.25) inset, 0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
        }}
        className=" w-40 px-4 py-2 mt-[5.3rem] bg-[#6927D2] text-white rounded-xl justify-center flex items-center"
      >
        Social Kit
      </td>
      {pricingPlans?.map((plan) => (
        <td
          key={plan.id}
          className={`p-4 text-black px-6 md:pt-20 font-albert font-normal text-sm text-center ${
            plan.id === highlightId ? "bg-blue-100" : "" // Apply light blue background to the highlighted column
          }`}
          style={{
            color: plan.id === highlightId ? "#000" : "black", // Apply blue text color to the highlighted column
          }}
        >
          <ul className="font-albert font-normal text-sm">
            {plan?.socialKit?.map((feature, i) => (
              <li key={i} className="flex flex-col">
                <div className="flex items-center space-x-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="22"
                    viewBox="0 0 24 22"
                    fill="none"
                  >
                    <path
                      d="M21.1835 7.02546L9.93347 17.5255C9.83549 17.6172 9.71906 17.69 9.59086 17.7397C9.46266 17.7894 9.32521 17.815 9.1864 17.815C9.04759 17.815 8.91014 17.7894 8.78194 17.7397C8.65374 17.69 8.53731 17.6172 8.43933 17.5255L3.51745 12.9317C3.41935 12.8401 3.34153 12.7314 3.28843 12.6118C3.23534 12.4922 3.20801 12.3639 3.20801 12.2344C3.20801 12.1049 3.23534 11.9767 3.28843 11.8571C3.34153 11.7374 3.41935 11.6287 3.51745 11.5372C3.61556 11.4456 3.73203 11.373 3.86021 11.3234C3.9884 11.2739 4.12578 11.2484 4.26452 11.2484C4.40327 11.2484 4.54065 11.2739 4.66884 11.3234C4.79702 11.373 4.91349 11.4456 5.0116 11.5372L9.18728 15.4345L19.6911 5.63257C19.8892 5.44764 20.158 5.34375 20.4382 5.34375C20.7184 5.34375 20.9871 5.44764 21.1852 5.63257C21.3834 5.81749 21.4947 6.06831 21.4947 6.32983C21.4947 6.59136 21.3834 6.84217 21.1852 7.0271L21.1835 7.02546Z"
                      fill="#6927D2"
                    />
                  </svg>
                  <span className="py-2">{feature}</span>
                </div>
                <hr className="my-2  w-full border-[#4141fa] h-[0.77px]" />
              </li>
            ))}
          </ul>
        </td>
      ))}
    </tr>
  );
};

export default SocialKitRow;
