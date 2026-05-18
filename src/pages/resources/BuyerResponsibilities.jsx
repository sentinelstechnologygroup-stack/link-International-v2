import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function BuyerResponsibilities() {
  return (
    <DocumentPage
      title="Buyer Responsibility Summary"
      subtitle="A plain-language summary explaining buyer responsibilities for destination-side costs, customs, duties, and delivery."
      audience="Buyers, importers, procurement teams, and businesses receiving goods through international trade facilitation."
      backLabel="Back to Buyer Resources"
      backLink="/resources/buyers"
      ctaLabel="Start Buyer Inquiry"
      ctaLink="/buyers"
      sections={[
        {
          heading: "Buyer Destination-Side Responsibilities",
          content: "Unless separately agreed in writing, buyers are generally responsible for the following destination-side obligations:",
          items: [
            "Destination-side customs clearance — engaging a licensed customs broker or qualified provider to clear goods through destination customs",
            "Import duties and taxes — paying all applicable duties, taxes, tariffs, and fees assessed by destination-country authorities",
            "Import permits and licenses — obtaining any required import permits, licenses, or regulatory approvals needed to receive the goods",
            "Port release and handling — arranging for port release, terminal charges, and any handling fees at the destination port or terminal",
            "Storage and demurrage — covering any storage, demurrage, or detention charges that may accrue at the destination port, terminal, or warehouse",
            "Final delivery — arranging and paying for inland transportation from the destination port or terminal to the final delivery address",
          ],
        },
        {
          heading: "Why This Matters",
          content: "International trade involves multiple parties, jurisdictions, and regulated services. Destination-side responsibilities are typically the buyer's obligation unless the parties specifically agree to different terms in writing. Understanding these responsibilities before beginning a sourcing process helps avoid delays, unexpected costs, and compliance issues.",
        },
        {
          heading: "LITC's Role",
          content: "LITC provides sourcing support, buyer-seller connection, and commercial facilitation. LITC does not act as the customs broker, freight forwarder, importer of record, or logistics provider unless expressly agreed in writing. LITC may help coordinate with qualified third-party providers for shipping, customs, and other regulated services.",
        },
        {
          heading: "Recommended Actions for Buyers",
          items: [
            "Consult with a licensed customs broker in your destination country before placing an order",
            "Understand applicable duties, taxes, and import requirements for your specific product",
            "Ensure you have all necessary import permits and licenses",
            "Arrange freight forwarding and inland transportation in advance",
            "Budget for destination-side costs including duties, taxes, port charges, and delivery",
          ],
        },
      ]}
    />
  );
}