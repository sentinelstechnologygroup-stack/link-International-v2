import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function ExportReadiness() {
  return (
    <DocumentPage
      title="Export Readiness Guide"
      subtitle="Helps sellers understand what information may be needed before connecting with buyers."
      audience="Sellers, manufacturers, and suppliers preparing to present products to international buyers."
      backLabel="Back to Seller Resources"
      backLink="/resources/sellers"
      ctaLabel="Start Seller Inquiry"
      ctaLink="/sellers"
      sections={[
        {
          heading: "What Is Export Readiness?",
          content: "Export readiness means having your product information, documentation, pricing, and logistics considerations organized before connecting with potential buyers. Being prepared helps make buyer introductions more effective and reduces delays.",
        },
        {
          heading: "Product Readiness",
          items: [
            "Product is available in commercial quantities",
            "Product specifications are documented and accurate",
            "Product photos and/or samples are available",
            "Quality standards and certifications are current",
            "Pricing structure is defined",
          ],
        },
        {
          heading: "Documentation Readiness",
          items: [
            "Ability to provide commercial invoices",
            "Ability to provide packing lists",
            "Certificate of origin available or obtainable",
            "Quality inspection reports available",
            "Export licenses or permits obtained (if required for your product/country)",
          ],
        },
        {
          heading: "Commercial Readiness",
          items: [
            "Commercial terms defined (FOB, CIF, EXW, etc.)",
            "Payment terms established",
            "Minimum order quantity set",
            "Lead time from order to shipment estimated",
            "Shipping port or origin point identified",
          ],
        },
        {
          heading: "Market Readiness",
          items: [
            "Target buyer markets identified",
            "Product compliance with target market regulations reviewed",
            "Packaging and labeling requirements for target markets understood",
            "Competition and pricing research completed",
          ],
        },
        {
          heading: "Important Note",
          content: "This guide provides general commercial considerations and does not constitute export compliance, legal, or regulatory advice. Sellers should consult qualified professionals for specific export requirements in their country.",
        },
      ]}
    />
  );
}