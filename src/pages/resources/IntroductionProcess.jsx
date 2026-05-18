import React from "react";
import DocumentPage from "../../components/shared/DocumentPage";

export default function IntroductionProcess() {
  return (
    <DocumentPage
      title="Trade Partner Introduction Overview"
      subtitle="Explains how LITC may help organize introductions, communication, and next steps between buyers, sellers, suppliers, and trade-service providers."
      audience="Sellers, buyers, and businesses interested in understanding LITC's introduction and coordination process."
      backLabel="Back to Seller Resources"
      backLink="/resources/sellers"
      ctaLabel="Start Seller Inquiry"
      ctaLink="/sellers"
      sections={[
        {
          heading: "How Introductions Work",
          content: "When LITC identifies a potential match between a buyer and seller, LITC may organize an introduction by sharing relevant commercial information (with appropriate consent), coordinating initial communication, and supporting next steps between the parties.",
        },
        {
          heading: "What LITC May Share",
          items: [
            "General product information and specifications",
            "Commercial terms and pricing structure",
            "Volume and availability information",
            "Origin and destination details",
            "Documentation readiness status",
          ],
        },
        {
          heading: "What Happens After Introduction",
          items: [
            "Buyers and sellers communicate directly or through LITC coordination",
            "Parties review commercial details, pricing, and terms",
            "Parties may request samples, additional documentation, or quality verification",
            "If parties agree to proceed, they negotiate and confirm commercial terms",
            "LITC may continue to support coordination, documentation organization, and third-party provider connections",
          ],
        },
        {
          heading: "LITC's Role in Introductions",
          content: "LITC facilitates introductions and coordinates communication but does not guarantee transaction completion, product quality, buyer payment, seller performance, or any specific commercial outcome. The relationship between buyer and seller is between those parties.",
        },
      ]}
    />
  );
}