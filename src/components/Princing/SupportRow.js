import React from "react";
import basic from "../../assets/basic.svg";
import pro from "../../assets/pro.svg";
import enter from "../../assets/enter.svg";
const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    price: 3000,
    currency: "USD",
    description: "Basic Services",
    details: `Getting started and off- site video messages`,
    buttonText: "Discuss your Project",
    tag: "Suitable for",
    icon: basic,
    techKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    brandKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    socialKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    support: "1.4 months",
    manager: "shared",
    payment: "3+1 month",
  },
  {
    id: "pro",
    name: "Pro",
    price: 5500,
    currency: "USD",
    description: "Everything in Basic +",
    details:
      "Best for brands with over 100K visitors/month and brands seeking enterprise-grade services",
    buttonText: "Discuss your Project",
    isPopular: true,
    icon: pro,
    techKit: {
      features: [
        "Web Based MVP",
        "App Based MVP",
        "Scalability Features",
        "Reporting",
        "User Management",
        "Analytics",
      ],
    },
    brandKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    socialKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    support: "1.4 months",
    manager: "shared",
    payment: "3+1 month",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 8000,
    currency: "USD",
    description: "Everything in Pro +",
    details:
      "Best for brands with 20K - 100K visitors/month and video messaging for power users",
    buttonText: "Discuss your Project",
    icon: enter,
    techKit: {
      features: [
        "Tailored Features",
        "Custom Integration",
        "Advance Architecture",
        "API Support",
        "Scalability for large user base",
        "API Support",
      ],
    },
    brandKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    socialKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    support: "1.4 months",
    manager: "shared",
    payment: "3+1 month",
  },
];

const SupportRow = ({ pricingPlans, highlightId = "pro" }) => {
  return (
    <tr className="">
      <td
        style={{
          boxShadow:
            "-3px -3px 3px 0px rgba(0, 0, 0, 0.25) inset, 3px 3px 3px 0px rgba(0, 0, 0, 0.25) inset, 0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
        }}
        className="w-40 px-4 py-2 mt-[5rem]  bg-[#6927D2] text-white rounded-xl justify-center self-center flex items-center"
      >
        Support
      </td>
      {pricingPlans?.map((plan) => (
        <td
          key={plan.id}
          style={{
            color: plan.id === highlightId ? "#000" : "black", // Apply blue text color to the highlighted column
          }}
          className={`p-4 text-black px-6 pt-20 font-albert font-normal text-sm text-center ${
            plan.id === highlightId ? "bg-blue-100" : "" // Apply light blue background to the highlighted column
          }`}
        >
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
            <span className="py-2 text-sm"> {plan.support}</span>
            <div className="relative group cursor-pointer">
              {/* Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
              >
                <path
                  d="M8.99903 2.3606C7.55275 2.3606 6.13895 2.78947 4.93642 3.59297C3.73388 4.39648 2.79662 5.53854 2.24316 6.87472C1.68969 8.21091 1.54488 9.68121 1.82703 11.0997C2.10919 12.5182 2.80564 13.8211 3.82831 14.8438C4.85098 15.8665 6.15394 16.5629 7.57243 16.8451C8.99091 17.1272 10.4612 16.9824 11.7974 16.429C13.1336 15.8755 14.2756 14.9382 15.0791 13.7357C15.8827 12.5332 16.3115 11.1194 16.3115 9.67309C16.3095 7.73433 15.5384 5.87555 14.1675 4.50464C12.7966 3.13372 10.9378 2.36264 8.99903 2.3606ZM8.99903 15.8606C7.77525 15.8606 6.57896 15.4977 5.56144 14.8178C4.54391 14.1379 3.75084 13.1716 3.28252 12.0409C2.8142 10.9103 2.69167 9.66623 2.93042 8.46597C3.16916 7.26572 3.75847 6.16321 4.6238 5.29787C5.48914 4.43253 6.59165 3.84323 7.7919 3.60449C8.99216 3.36574 10.2363 3.48827 11.3669 3.95659C12.4975 4.42491 13.4639 5.21798 14.1437 6.2355C14.8236 7.25303 15.1865 8.44932 15.1865 9.67309C15.1847 11.3136 14.5322 12.8863 13.3722 14.0463C12.2122 15.2062 10.6395 15.8587 8.99903 15.8606ZM10.124 13.0481C10.124 13.1973 10.0648 13.3404 9.95927 13.4458C9.85378 13.5513 9.71071 13.6106 9.56153 13.6106C9.26316 13.6106 8.97701 13.4921 8.76603 13.2811C8.55505 13.0701 8.43653 12.784 8.43653 12.4856V9.67309C8.28734 9.67309 8.14427 9.61383 8.03878 9.50834C7.93329 9.40285 7.87403 9.25978 7.87403 9.11059C7.87403 8.96141 7.93329 8.81834 8.03878 8.71285C8.14427 8.60736 8.28734 8.5481 8.43653 8.5481C8.73489 8.5481 9.02104 8.66662 9.23202 8.8776C9.443 9.08858 9.56153 9.37473 9.56153 9.67309V12.4856C9.71071 12.4856 9.85378 12.5449 9.95927 12.6503C10.0648 12.7558 10.124 12.8989 10.124 13.0481ZM7.87403 6.57935C7.87403 6.41247 7.92351 6.24934 8.01622 6.11058C8.10894 5.97183 8.24071 5.86368 8.39489 5.79982C8.54906 5.73596 8.71871 5.71925 8.88238 5.75181C9.04605 5.78436 9.1964 5.86472 9.3144 5.98272C9.4324 6.10072 9.51276 6.25107 9.54531 6.41474C9.57787 6.57841 9.56116 6.74806 9.4973 6.90223C9.43344 7.05641 9.32529 7.18819 9.18654 7.2809C9.04778 7.37361 8.88465 7.4231 8.71778 7.4231C8.494 7.4231 8.27939 7.3342 8.12115 7.17597C7.96292 7.01773 7.87403 6.80312 7.87403 6.57935Z"
                  fill="black"
                />
              </svg>
              {/* Tooltip */}

              <div className="relative">
                <div className="absolute -right-[25px] text-left font-albert -top-[7rem] p-2 w-[120px] bg-black hidden  group-hover:block text-white text-[9px] leading-3 rounded-[4px] shadow-md">
                  The number of months support will be given to the startup
                  <div className="absolute right-6 -bottom-2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-black"></div>
                </div>
              </div>

              {/* <div className="absolute right-0 text-left font-albert  -top-[5rem] p-2 h-18 w-[120px] bg-black text-white text-[9px]  rounded-lg shadow-md group-hover:block">
                The number of months support will be given to the startup
              </div> */}
            </div>
          </div>
          <hr className="my-2  w-full border-[#4141fa] h-[0.77px]" />
        </td>
      ))}
    </tr>
  );
};

export default SupportRow;

