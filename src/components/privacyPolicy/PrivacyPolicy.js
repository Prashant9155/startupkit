// src/PrivacyPolicy.js
import React, { useEffect, useState } from "react";
import client from "../../sanityClient";

const PrivacyPolicy = () => {
  const [privacyPolicy, setPrivacyPolicy] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "privacyPolicy"]{
          title,
          introText,
          sections[]{
            title,
            content
          }
        }`
      )
      .then((data) => setPrivacyPolicy(data[0]))
      .catch(console.error);
  }, []);

  if (!privacyPolicy) {
    return <div>Loading...</div>;
  }

  return (
    <div className="md:mx-20 md:mt-20 mt-10 mx-4">
      <h1 className="md:text-4xl text-2xl font-inter font-bold md:mb-12 mb-7">
        {privacyPolicy.title}
      </h1>
      <h2 className="md:text-xl text-base font-medium font-inter mb-4">
        {privacyPolicy.title}
      </h2>
      <p
        style={{ color: "rgba(0, 0, 0, 0.50)" }}
        className="md:mb-9 mb-10 text-sm font-inter font-medium"
      >
        {privacyPolicy.introText}
      </p>
      {privacyPolicy.sections.map((section, index) => (
        <section key={index} className="mb-4">
          <h2 className="text-xl font-semibold font-inter  mb-4">
            {section.title}
          </h2>
          <p
            style={{ color: "rgba(0, 0, 0, 0.50)" }}
            className="md:mb-9 text-sm font-inter font-medium"
          >
            {section.content}
          </p>
        </section>
      ))}
    </div>
  );
};

export default PrivacyPolicy;
