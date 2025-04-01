import React, { useEffect, useState } from "react";
import TableHeader from "./TableHeader";
import PricingAction from "./PricingAction";
import PricingDesc from "./PricingDesc";
import TechKitRow from "./TechKit";
import BrandKitRow from "./BrandKitRow";
import SocialKitRow from "./SocialKitRow";
import SupportRow from "./SupportRow";
import ManagerRow from "./ManagerRow";
import PaymentRow from "./PaymentRow";
import SuitableFor from "./SuitableFor";
import client from "../../sanityClient";

const PricingTable = () => {
  const [pricingPlans, setPricingPlans] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "pricingTable"]{
        plans[] {
          id,
          name,
          price,
          currency,
          description,
          details,
          buttonText,
          tag,
          "icon": icon.asset->url,
          isPopular,
          "techKit": techKit[],
          "brandKit": brandKit[],
          "socialKit": socialKit[],
          support,
          manager,
          payment
        }
      }`
      )
      .then((data) => {
        if (data.length > 0) {
          setPricingPlans(data[0].plans); // Extract the first document's plans array
        }
      })
      .catch(console.error);
  }, []);

  const highlightId = "pro"; // Highlight the "Pro" column

  return (
    <div className="hidden md:flex overflow-x-auto md:mx-40 md:mt-28">
      <table className="table-auto w-full border-collapse table-layout-fixed">
        {/* Table Header */}
        <TableHeader pricingPlans={pricingPlans} highlightId={highlightId} />

        {/* Table Body */}
        <tbody>
          <PricingAction
            pricingPlans={pricingPlans}
            highlightId={highlightId}
          />
          <PricingDesc pricingPlans={pricingPlans} highlightId={highlightId} />
          <SuitableFor pricingPlans={pricingPlans} highlightId={highlightId} />
          <TechKitRow pricingPlans={pricingPlans} highlightId={highlightId} />
          <BrandKitRow pricingPlans={pricingPlans} highlightId={highlightId} />
          <SocialKitRow pricingPlans={pricingPlans} highlightId={highlightId} />
          <SupportRow pricingPlans={pricingPlans} highlightId={highlightId} />
          <ManagerRow pricingPlans={pricingPlans} highlightId={highlightId} />
          <PaymentRow pricingPlans={pricingPlans} highlightId={highlightId} />
        </tbody>
      </table>
    </div>
  );
};

export default PricingTable;
