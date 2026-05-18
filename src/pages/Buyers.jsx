import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import InquiryForm from "../components/shared/InquiryForm";
import ContactCTA from "../components/shared/ContactCTA";

const BUYER_FIELDS = [
  { name: "name", label: "Full Name", required: true, placeholder: "Your full name" },
  { name: "company", label: "Company", required: true, placeholder: "Company name" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@company.com" },
  { name: "phone", label: "Phone", placeholder: "+1 (555) 000-0000" },
  { name: "product", label: "Product Needed", required: true, placeholder: "Describe the product you're looking for", fullWidth: true },
  { name: "quantity", label: "Quantity / Estimated Volume", placeholder: "e.g., 5,000 units, 20 metric tons" },
  { name: "destination", label: "Destination Country", required: true, placeholder: "Country of delivery" },
  { name: "timeline", label: "Timeline", placeholder: "e.g., 30 days, Q3 2025" },
  { name: "budget", label: "Budget Range (Optional)", placeholder: "e.g., $10,000 - $50,000" },
  { name: "existingSupplier", label: "Do you already have supplier contacts?", type: "select", options: ["Yes", "No", "Exploring options"] },
  { name: "shippingSupport", label: "Do you need shipping coordination support?", type: "select", options: ["Yes", "No", "Not sure yet"] },
  { name: "notes", label: "Additional Notes", type: "textarea", placeholder: "Any other details about your sourcing needs...", fullWidth: true },
];

const CONSENT_TEXT = "I understand that LITC provides sourcing, coordination, and commercial facilitation services and does not act as the buyer, seller, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing.";

export default function Buyers() {
  return (
    <div>
      <PageHero
        title="Product Sourcing Support for Buyers"
        description="LITC helps buyers identify product options, connect with sellers or suppliers, coordinate commercial information, and organize next steps."
      >
        <div className="mt-6 flex gap-3">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#buyer-form">Start Buyer Inquiry</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            <Link to="/resources/buyers">Buyer Resources</Link>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">
                How LITC supports buyers.
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  LITC helps buyers clarify product needs, identify possible product sources, connect with sellers or suppliers, and coordinate commercial next steps.
                </p>
                <p>
                  Whether you need raw materials, finished goods, industrial components, or consumer products, LITC can help research available options and organize the sourcing process.
                </p>
                <p>
                  Submitting an inquiry starts a review and coordination process. LITC does not guarantee product availability, buyer interest, seller acceptance, pricing, shipping feasibility, customs clearance, or transaction completion.
                </p>
              </div>

              {/* Buyer responsibility note */}
              <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-amber-900 mb-1">Buyer Responsibility Note</h4>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Unless separately agreed in writing, buyers are responsible for destination-side customs clearance, duties, taxes, import permits, port release, storage/demurrage, and final delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3" id="buyer-form">
              <h3 className="font-semibold text-lg mb-4">Buyer Inquiry Form</h3>
              <InquiryForm
                fields={BUYER_FIELDS}
                consentText={CONSENT_TEXT}
                submitLabel="Submit Buyer Inquiry"
                formName="buyer"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        headline="Need help finding the right product?"
        primaryLabel="View Buyer Resources"
        primaryLink="/resources/buyers"
        secondaryLabel="Contact LITC"
        secondaryLink="/contact"
      />
    </div>
  );
}