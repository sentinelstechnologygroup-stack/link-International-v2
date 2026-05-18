import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function SellerChecklist() {
  return (
    <DocumentPage
      title="Seller Product Submission Checklist"
      subtitle="A checklist to help sellers prepare product descriptions, specifications, pricing structure, origin information, availability, packaging details, and commercial terms."
      audience="Sellers, manufacturers, suppliers, and exporters looking to present products through LITC."
      backLabel="Back to Seller Resources"
      backLink="/resources/sellers"
      ctaLabel="Start Seller Inquiry"
      ctaLink="/sellers"
      sections={[
        {
          heading: "Product Description",
          items: [
            "Clear product name and description",
            "Product category (raw material, finished good, component, etc.)",
            "Key features and specifications (size, weight, material, grade)",
            "Quality certifications or standards met (ISO, CE, USDA, etc.)",
            "Product photos or catalog (if available)",
          ],
        },
        {
          heading: "Pricing and Commercial Terms",
          items: [
            "Unit price or pricing structure",
            "Available commercial terms (FOB, CIF, EXW, etc.)",
            "Volume-based pricing tiers (if applicable)",
            "Currency of pricing",
            "Payment terms offered",
          ],
        },
        {
          heading: "Origin and Availability",
          items: [
            "Country of origin / manufacturing location",
            "Current inventory or production capacity",
            "Lead time from order to shipment",
            "Seasonal availability considerations",
            "Minimum order quantity (MOQ)",
          ],
        },
        {
          heading: "Packaging and Shipping",
          items: [
            "Packaging type and dimensions",
            "Products per carton / pallet",
            "Gross and net weight per unit",
            "Container load capacity (20ft, 40ft, 40ft HC)",
            "Shipping port / origin point",
          ],
        },
        {
          heading: "Documentation Readiness",
          items: [
            "Commercial invoice capability",
            "Packing list preparation",
            "Certificate of origin availability",
            "Quality inspection reports or lab certificates",
            "Export licenses or permits (if required)",
          ],
        },
        {
          heading: "Target Markets",
          items: [
            "Preferred target buyer countries or regions",
            "Experience with international sales (new or established exporter)",
            "Current export markets (if any)",
            "Buyer type preferences (distributor, wholesaler, end-user, etc.)",
          ],
        },
      ]}
    />
  );
}