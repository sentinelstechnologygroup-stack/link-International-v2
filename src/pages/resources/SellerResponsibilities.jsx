import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function SellerResponsibilities() {
  return (
    <DocumentPage
      title="Seller Responsibility Summary"
      subtitle="A summary of seller responsibilities for product information, origin-side documentation, and commercial obligations."
      audience="Sellers, manufacturers, suppliers, and exporters working with LITC."
      backLabel="Back to Seller Resources"
      backLink="/resources/sellers"
      ctaLabel="Start Seller Inquiry"
      ctaLink="/sellers"
      sections={[
        {
          heading: "Seller Responsibilities",
          content: "Sellers are responsible for accurate product information, product availability, origin-side documentation, agreed commercial terms, and any obligations they separately agree to in writing.",
        },
        {
          heading: "Specific Responsibilities",
          items: [
            "Providing accurate and complete product descriptions, specifications, and pricing information",
            "Confirming product availability and lead times",
            "Preparing and providing origin-side commercial documentation (invoices, packing lists, certificates of origin, etc.)",
            "Meeting agreed commercial terms, quantities, and quality standards",
            "Complying with origin-country export regulations and requirements",
            "Obtaining any required export permits or licenses",
            "Ensuring products meet stated certifications and quality standards",
            "Communicating any changes to product availability, pricing, or terms promptly",
          ],
        },
        {
          heading: "LITC's Role",
          content: "LITC helps sellers present product opportunities, organize product information, and connect with potential buyers or trade partners. LITC does not guarantee buyer interest, transaction completion, or payment. LITC acts as a facilitator and coordinator, not as the buyer, importer, or purchaser unless expressly agreed in writing.",
        },
        {
          heading: "Recommended Actions for Sellers",
          items: [
            "Prepare complete and accurate product information before submitting an inquiry",
            "Ensure all documentation is up-to-date and ready for commercial review",
            "Understand your origin-country export requirements",
            "Be prepared to communicate directly with potential buyers when introductions are made",
            "Consult with qualified export advisors if needed",
          ],
        },
      ]}
    />
  );
}