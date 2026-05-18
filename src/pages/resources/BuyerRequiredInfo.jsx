import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function BuyerRequiredInfo() {
  return (
    <DocumentPage
      title="Required Information for Product Sourcing"
      subtitle="Outlines the information buyers should provide to help LITC review and support a sourcing request."
      audience="Buyers, procurement teams, and businesses submitting product sourcing requests to LITC."
      backLabel="Back to Buyer Resources"
      backLink="/resources/buyers"
      ctaLabel="Start Buyer Inquiry"
      ctaLink="/buyers"
      sections={[
        {
          heading: "Why Complete Information Matters",
          content: "The more complete and accurate the information provided, the more effectively LITC can research options, identify potential suppliers, and organize the sourcing process. Incomplete information may result in delays or limited sourcing results.",
        },
        {
          heading: "Required Information",
          items: [
            "Product type and description — what product you need, including general category and purpose",
            "Product specifications — size, weight, material, grade, quality standards, certifications required",
            "Quantity — estimated order volume (units, weight, pallets, containers, etc.)",
            "Destination country — where the product will be delivered",
            "Timeline — when you need the product, including any hard deadlines",
          ],
        },
        {
          heading: "Recommended Additional Information",
          items: [
            "Budget range — helps narrow sourcing options (optional but helpful)",
            "Supplier preferences — preferred countries of origin, factory size, certifications",
            "Existing supplier contacts — if you already have contacts you want LITC to coordinate with",
            "Commercial terms — preferred terms such as FOB, CIF, EXW (if known)",
            "Shipping coordination needs — whether you need help coordinating with logistics providers",
            "Documentation needs — specific documents required for your market (certificates, lab reports, etc.)",
            "Regulatory requirements — import permits, licenses, or compliance standards",
          ],
        },
        {
          heading: "How to Submit",
          content: "You can submit this information through the Buyer Inquiry Form on our website, or contact LITC directly at Info@LinkInternational.us or 1-832-432-0224.",
        },
      ]}
    />
  );
}