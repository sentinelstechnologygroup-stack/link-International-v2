import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "../components/shared/PageHero";
import InquiryForm from "../components/shared/InquiryForm";
import ContactCTA from "../components/shared/ContactCTA";

const SELLER_FIELDS = [
  { name: "name", label: "Full Name", required: true, placeholder: "Your full name" },
  { name: "company", label: "Company", required: true, placeholder: "Company name" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@company.com" },
  { name: "phone", label: "Phone", placeholder: "+1 (555) 000-0000" },
  { name: "product", label: "Product Offered", required: true, placeholder: "Describe the product you offer", fullWidth: true },
  { name: "origin", label: "Country of Origin", required: true, placeholder: "Country where product is produced" },
  { name: "quantity", label: "Available Quantity / Volume", placeholder: "e.g., 10,000 units/month" },
  { name: "moq", label: "Minimum Order Quantity", placeholder: "e.g., 500 units" },
  { name: "exportReady", label: "Export Readiness", type: "select", options: ["Ready to export", "Preparing for export", "Need guidance", "Not sure"] },
  { name: "documentation", label: "Current Documentation Available", type: "select", options: ["Full documentation ready", "Partial documentation", "Need to prepare", "Not sure what is needed"] },
  { name: "targetMarkets", label: "Target Buyer Markets", placeholder: "e.g., USA, Europe, Middle East", fullWidth: true },
  { name: "notes", label: "Additional Notes", type: "textarea", placeholder: "Any other details about your product offering...", fullWidth: true },
];

const CONSENT_TEXT = "I understand that LITC provides sourcing, coordination, and commercial facilitation services and does not act as the buyer, seller, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing.";

export default function Sellers() {
  return (
    <div>
      <PageHero
        title="Connect With Potential Buyers and Trade Opportunities"
        description="LITC helps sellers, suppliers, and manufacturers connect with potential buyers and commercial opportunities."
      >
        <div className="mt-6 flex gap-3">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#seller-form">Start Seller Inquiry</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            <Link to="/resources/sellers">Seller Resources</Link>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">
                How LITC supports sellers.
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  LITC helps sellers present product opportunities, organize product information, and connect with potential buyers or trade partners.
                </p>
                <p>
                  Whether you manufacture goods, supply raw materials, or produce finished products, LITC can help coordinate introductions with businesses looking for what you offer.
                </p>
                <p>
                  Sellers are responsible for accurate product information, product availability, origin-side documentation, agreed commercial terms, and any obligations they separately agree to in writing.
                </p>
              </div>
            </div>
            <div className="lg:col-span-3" id="seller-form">
              <h3 className="font-semibold text-lg mb-4">Seller Inquiry Form</h3>
              <InquiryForm
                fields={SELLER_FIELDS}
                consentText={CONSENT_TEXT}
                submitLabel="Submit Seller Inquiry"
                formName="seller"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        headline="Looking to connect your products with buyers?"
        primaryLabel="View Seller Resources"
        primaryLink="/resources/sellers"
        secondaryLabel="Contact LITC"
        secondaryLink="/contact"
      />
    </div>
  );
}