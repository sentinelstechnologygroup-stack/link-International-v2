import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function BuyerChecklist() {
  return (
    <DocumentPage
      title="Product Sourcing Request Checklist"
      subtitle="A practical checklist to help buyers define product specifications, estimated volume, destination requirements, timing, and budget considerations before sourcing begins."
      audience="Buyers, procurement teams, purchasing managers, and businesses looking to source products through LITC."
      backLabel="Back to Buyer Resources"
      backLink="/resources/buyers"
      ctaLabel="Start Buyer Inquiry"
      ctaLink="/buyers"
      sections={[
        {
          heading: "Product Information",
          content: "Provide as much detail as possible about the product you need.",
          items: [
            "Product name and general description",
            "Detailed product specifications (size, weight, material, grade, quality standards)",
            "Product category (raw material, component, finished good, etc.)",
            "Preferred brands, certifications, or standards (if applicable)",
            "Sample requirements (do you need product samples before ordering?)",
          ],
        },
        {
          heading: "Quantity and Volume",
          items: [
            "Estimated order quantity (units, weight, volume)",
            "Whether this is a one-time order or recurring requirement",
            "Frequency of future orders (if recurring)",
            "Minimum and maximum order quantity flexibility",
          ],
        },
        {
          heading: "Destination and Delivery",
          items: [
            "Destination country and city/region",
            "Preferred delivery location (port, warehouse, business address)",
            "Any special delivery or handling requirements",
            "Whether you have an existing freight forwarder, customs broker, or logistics provider",
          ],
        },
        {
          heading: "Timeline",
          items: [
            "Desired delivery date or timeline",
            "Flexibility on timing",
            "Any seasonal or deadline-driven requirements",
          ],
        },
        {
          heading: "Budget and Commercial Terms",
          items: [
            "Budget range (if available — helps narrow sourcing options)",
            "Preferred commercial terms (FOB, CIF, EXW, etc., if known)",
            "Payment terms preferences",
            "Currency preferences",
          ],
        },
        {
          heading: "Supplier Preferences",
          items: [
            "Preferred countries of origin",
            "Existing supplier contacts (if any)",
            "Required supplier certifications or qualifications",
            "Supplier size preferences (factory, trading company, etc.)",
          ],
        },
        {
          heading: "Documentation and Compliance",
          items: [
            "Required documentation (certificates of origin, quality certificates, etc.)",
            "Regulatory or compliance requirements for your destination market",
            "Import permits or licenses needed (buyer responsibility unless agreed otherwise)",
          ],
        },
        {
          heading: "Important Note",
          content: "This checklist helps organize your sourcing request. LITC does not guarantee product availability, pricing, or transaction completion. Submitting a complete checklist helps LITC provide more effective sourcing support.",
        },
      ]}
    />
  );
}