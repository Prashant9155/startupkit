import React from "react";
import techKit from "../../assets/techKit.png";
import socialKit from "../../assets/socialKit.png";
import brandKit from "../../assets/brandKit.png";
const StartUpKit = () => {
  const kits = [
    {
      title: "Tech Kit",
      logo: techKit,
      description: "Build Smart, Launch Fast",
      details:
        "Fully-Functional User App, Admin Dashboard, and Service Provider Module designed for scalability.",
      gradient: "bg-gradient-to-r from-purple-500 to-blue-500",
    },
    {
      title: "Brand Kit",
      logo: brandKit,
      description: "Empowering Startups, Identity",
      details:
        "Fully-Functional User App, Admin Dashboard, and Service Provider Module designed for scalability.",
      gradient: "bg-gradient-to-r from-yellow-400 to-red-500",
    },
    {
      title: "Social Kit",
      logo: socialKit,
      description: "Boost Your Digital Presence",
      details:
        "Fully-Functional User App, Admin Dashboard, and Service Provider Module designed for scalability.",
      gradient: "bg-gradient-to-r from-green-400 to-teal-500",
    },
  ];

  const offerings = [
    {
      title: "App Development",
      description:
        "Fully-Functional User App, Admin Dashboard, and Service Provider Module designed for scalability.",
    },
    {
      title: "Website Development",
      description:
        "CMS-based Landing Pages, Business Websites, and E-commerce Platform tailored for growth.",
    },
    {
      title: "Admin Dashboards",
      description:
        "Centralized dashboards for seamless data management, analytics, and operational control.",
    },
    {
      title: "SaaS Platforms",
      description:
        "Subscription-ready, scalable SaaS products with secure-cloud integration.",
    },
    {
      title: "Post-Launch Support",
      description:
        "3 months of free tech support for troubleshooting and updates.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-10 space-y-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold font-albert mb-4">
          Indic StartUp Kit:
        </h1>
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
          Your Complete Solution to Launch, Brand, and Scale
        </h2>
      </div>

      {/* <div className="grid grid-cols-3">
        <div className="grid md:grid-cols-1 gap-8">
          {kits.map((kit, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg text-white shadow-lg hover:scale-105 transform transition ${kit.gradient}`}
            >
              <img src={kit.logo} className="w-11 h-11" />
              <h3 className="text-xl font-bold mb-2">{kit.title}</h3>
              <h4 className="text-lg font-semibold mb-4">{kit.description}</h4>
              <p>{kit.details}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6">Our Offerings</h3>
          <ul className="space-y-4">
            {offerings.map((offering, index) => (
              <li
                key={index}
                className="p-6 border rounded-lg shadow hover:bg-gray-100 transition"
              >
                <h4 className="text-xl font-bold mb-2">{offering.title}</h4>
                <p className="text-gray-600">{offering.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {[
            { src: "/path/to/dashboard-image.png", label: "Dashboard" },
            { src: "/path/to/app-image.png", label: "App" },
            { src: "/path/to/website-image.png", label: "Website" },
          ].map((image, index) => (
            <div key={index} className="text-center">
              <img
                src={image.src}
                alt={image.label}
                className="w-60 h-40 object-cover rounded-lg shadow"
              />
              <p className="mt-4 font-bold text-gray-600">{image.label}</p>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
};

export default StartUpKit;
