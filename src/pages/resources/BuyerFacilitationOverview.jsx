import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function BuyerFacilitationOverview() {
  return (
    <DocumentPage
      title="Trade Facilitation Overview"
      subtitle="Explains LITC's role as a sourcing and commercial facilitation company, including what LITC supports and what requires third-party providers."
      audience="Buyers, sellers, and businesses considering working with LITC for sourcing and trade facilitation."
      backLabel="Back to Buyer Resources"
      backLink="/resources/buyers"
      ctaLabel="Start Buyer Inquiry"
      ctaLink="/buyers"
      sections={[
        {
          heading: "What Is Trade Facilitation?",
          content: "Trade facilitation is the process of helping businesses connect, coordinate, and organize international trade activities. LITC provides trade facilitation by supporting sourcing, buyer-seller connections, procurement coordination, documentation organization, and shipping coordination support through qualified third-party providers.",
        },
        {
          heading: "What LITC Supports",
          items: [
            "Product sourcing — helping buyers identify potential product sources and supplier options",
            "Buyer-seller connection — introducing businesses to potential trade partners",
            "Procurement coordination — organizing product details, quantities, and commercial requirements",
            "Trade documentation support — helping organize commercial documents with qualified providers",
            "Shipping coordination support — coordinating communication with qualified freight and logistics providers",
            "Commercial facilitation — supporting communication and next steps between involved parties",
          ],
        },
        {
          heading: "What May Require Third-Party Providers",
          items: [
            "Freight forwarding and carrier services",
            "Customs brokerage and clearance",
            "Cargo insurance",
            "Legal advice and contract review",
            "Tax, duty, and compliance guidance",
            "Import/export licensing",
            "Warehouse and storage coordination",
            "Final-mile delivery",
          ],
        },
        {
          heading: "How LITC Works With Third-Party Providers",
          content: "LITC may help identify and coordinate with qualified third-party providers for regulated services. LITC does not guarantee the performance, pricing, or availability of third-party providers and does not assume liability for their services. The relationship between the buyer/seller and any third-party provider is separate from LITC's facilitation role.",
        },
      ]}
    />
  );
}