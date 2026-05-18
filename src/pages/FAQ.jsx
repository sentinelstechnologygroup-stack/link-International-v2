import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PageHero from "../components/shared/PageHero";
import ContactCTA from "../components/shared/ContactCTA";

const FAQ_CATEGORIES = [
  {
    category: "General",
    items: [
      {
        q: "What does Link International Trading Company do?",
        a: "Link International Trading Company provides sourcing support, buyer-seller connection support, procurement coordination, trade documentation support, shipping coordination support, third-party provider coordination, and commercial facilitation. LITC helps businesses find products, connect with trade partners, and coordinate support through qualified providers.",
      },
      {
        q: "Is submitting an inquiry a guarantee that LITC can source or sell a product?",
        a: "No. Submitting an inquiry starts a review and coordination process. LITC does not guarantee product availability, buyer interest, seller acceptance, pricing, shipping feasibility, customs clearance, or transaction completion.",
      },
    ],
  },
  {
    category: "LITC's Role",
    items: [
      {
        q: "Is LITC the buyer or seller in a transaction?",
        a: "No. LITC is not the buyer or seller unless expressly agreed in writing. LITC generally acts as a sourcing, connection, coordination, and commercial facilitation company.",
      },
      {
        q: "Does LITC act as the importer or exporter of record?",
        a: "No. LITC is not the importer of record or exporter of record unless expressly agreed in writing.",
      },
      {
        q: "Does LITC provide freight forwarding or carrier services?",
        a: "No. LITC is not a freight forwarder, carrier, shipper, or logistics provider unless expressly agreed in writing. LITC may help coordinate communication with qualified third-party providers.",
      },
    ],
  },
  {
    category: "Buyers",
    items: [
      {
        q: "Can LITC help find products?",
        a: "Yes. LITC can help buyers clarify product needs, identify possible product sources, connect with sellers or suppliers, and coordinate commercial next steps.",
      },
      {
        q: "What information should buyers provide?",
        a: "Buyers should provide product description, specifications, quantity, destination country, expected timeline, budget considerations, supplier preferences, and any documentation or shipping coordination needs.",
      },
    ],
  },
  {
    category: "Sellers",
    items: [
      {
        q: "Can LITC help sellers find buyers?",
        a: "Yes. LITC can help sellers present product opportunities, organize product information, and connect with potential buyers or trade partners.",
      },
      {
        q: "What information should sellers provide?",
        a: "Sellers should provide product description, origin country, available quantity, minimum order quantity, pricing structure if available, export readiness, documentation status, and target buyer markets.",
      },
    ],
  },
  {
    category: "Shipping Coordination",
    items: [
      {
        q: "Can LITC coordinate shipping support?",
        a: "LITC may help coordinate communication with qualified third-party shipping, freight, carrier, or logistics providers. LITC does not itself act as the shipper, carrier, freight forwarder, or customs broker unless expressly agreed in writing.",
      },
    ],
  },
  {
    category: "Customs / Duties / Taxes",
    items: [
      {
        q: "Does LITC handle customs clearance?",
        a: "LITC does not act as a customs broker unless expressly agreed in writing and handled through properly qualified providers. Customs clearance may require a licensed customs broker or other qualified third-party provider.",
      },
      {
        q: "Who pays duties, taxes, and destination-side costs?",
        a: "Unless separately agreed in writing, the buyer is responsible for destination-side customs clearance, duties, taxes, import permits, port release, storage/demurrage, and final delivery.",
      },
    ],
  },
  {
    category: "Documentation",
    items: [
      {
        q: "Does LITC help with trade documentation?",
        a: "LITC may help organize and coordinate commercial documentation such as product specifications, commercial invoices, and packing lists. LITC does not provide legal, tax, customs brokerage, or regulated compliance services unless separately agreed and properly qualified third-party providers are involved.",
      },
    ],
  },
  {
    category: "Third-Party Providers",
    items: [
      {
        q: "Does LITC provide legal, tax, customs, or insurance advice?",
        a: "No. LITC does not provide legal, tax, customs, insurance, or regulatory advice. Those matters may require qualified professional providers.",
      },
      {
        q: "Can LITC connect me with third-party logistics or trade-service providers?",
        a: "LITC may help identify and coordinate with qualified third-party providers for shipping, freight, customs, insurance, and other regulated services. LITC does not guarantee the performance, availability, or pricing of any third-party provider.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <div>
      <PageHero
        title="Frequently Asked Questions"
        description="Clear answers about LITC's role, buyer and seller responsibilities, shipping coordination, customs, documentation, and third-party services."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {FAQ_CATEGORIES.map(({ category, items }) => (
            <div key={category} className="mb-10">
              <h2 className="font-display text-xl font-semibold mb-4 text-foreground">{category}</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {items.map((item, i) => (
                  <AccordionItem key={i} value={`${category}-${i}`} className="bg-card border border-border rounded-lg px-6">
                    <AccordionTrigger className="text-left font-medium text-sm py-4">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <ContactCTA
        headline="Have a question not answered here?"
        primaryLabel="Contact LITC"
        primaryLink="/contact"
        secondaryLabel="View Trade Responsibilities"
        secondaryLink="/trade-responsibilities"
      />
    </div>
  );
}