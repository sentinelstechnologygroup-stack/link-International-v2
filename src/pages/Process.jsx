import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import ContactCTA from "../components/shared/ContactCTA";
import DisclaimerBanner from "../components/shared/DisclaimerBanner";

const STEPS = [
  {
    step: 1,
    title: "Request Intake",
    description: "Submit your sourcing or trade request through our buyer or seller inquiry form. Include product details, volume, destination or origin, timeline, and any specific requirements. LITC reviews every inquiry to understand the commercial opportunity.",
  },
  {
    step: 2,
    title: "Product / Opportunity Review",
    description: "LITC evaluates the product type, market conditions, commercial feasibility, and coordination requirements. This review helps determine how LITC can best support the inquiry and what additional information may be needed.",
  },
  {
    step: 3,
    title: "Partner Search",
    description: "LITC helps identify potential buyers, sellers, suppliers, or trade partners based on the inquiry. This may include supplier research, buyer outreach, or connecting with qualified trade contacts across target markets.",
  },
  {
    step: 4,
    title: "Commercial Coordination",
    description: "LITC supports introductions between interested parties, helps organize commercial information, coordinates communication, and assists with documentation organization. The goal is to help move the conversation from inquiry to organized next steps.",
  },
  {
    step: 5,
    title: "Documentation Organization",
    description: "LITC may help organize and coordinate commercial documentation such as product specifications, commercial invoices, packing lists, and other trade-related paperwork. LITC does not provide legal, tax, or customs brokerage services unless separately agreed.",
  },
  {
    step: 6,
    title: "Third-Party Service Coordination",
    description: "When regulated services are needed — such as shipping, freight forwarding, customs clearance, cargo insurance, or legal/tax guidance — LITC can help identify and coordinate with qualified third-party providers.",
  },
  {
    step: 7,
    title: "Buyer / Seller Next Steps",
    description: "Once parties are connected and coordination is underway, buyers and sellers proceed with their respective responsibilities. LITC continues to provide coordination support as agreed.",
  },
];

const LITC_DOES = [
  "Sourcing support and product research",
  "Buyer and seller introductions",
  "Communication coordination between parties",
  "Commercial documentation organization",
  "Trade-service partner coordination",
  "Procurement coordination support",
  "Shipping coordination support through third-party providers",
];

const LITC_DOES_NOT = [
  "Act as the buyer or seller in a transaction",
  "Act as the shipper, carrier, or freight forwarder",
  "Act as a customs broker or licensed customs provider",
  "Act as the importer or exporter of record",
  "Assume destination-side duties, taxes, customs, or final delivery",
  "Provide legal, tax, insurance, or regulatory advice",
  "Guarantee transaction completion, product availability, or pricing",
];

export default function Process() {
  return (
    <div>
      <PageHero
        title="How LITC Works"
        description="A clear, step-by-step look at how LITC supports sourcing, trade coordination, and commercial facilitation."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-0">
            {STEPS.map(({ step, title, description }, i) => (
              <div key={step} className="relative flex gap-6 pb-10">
                {/* Timeline line */}
                {i < STEPS.length - 1 && (
                  <div className="absolute left-5 top-12 bottom-0 w-px bg-border" />
                )}
                <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center border-2 border-accent z-10">
                  <span className="text-accent font-bold text-sm">{step}</span>
                </div>
                <div className="pt-1">
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-border/60">
              <CardContent className="p-8">
                <h3 className="font-display text-xl font-semibold mb-6 text-foreground">What LITC Does</h3>
                <ul className="space-y-3">
                  {LITC_DOES.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-border/60">
              <CardContent className="p-8">
                <h3 className="font-display text-xl font-semibold mb-6 text-foreground">What LITC Does Not Automatically Do</h3>
                <ul className="space-y-3">
                  {LITC_DOES_NOT.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive/60 mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <DisclaimerBanner />
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}