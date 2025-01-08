import React from "react";
import ContactHeader from "./ContactHeader";
import ContactInfo from "./ContactInfo";
import NewsletterSubscription from "./NewsletterSubscription";

const ContactUsPage = () => {
  return (
    <div className="md:px-16 lg:px-32">
      <ContactHeader />
      <ContactInfo />
      <NewsletterSubscription />
    </div>
  );
};

export default ContactUsPage;
