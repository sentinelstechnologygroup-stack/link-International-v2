import React from "react";
import { Shield, Users, Truck, AlertTriangle, Scale, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PageHero from "../components/shared/PageHero";
import ContactCTA from "../components/shared/ContactCTA";

const SECTIONS = [
  {
    icon: Shield,
    title: "LITC's Role",
    content: "Link International Trading Company provides sourcing support, buyer-seller connection support, trade coordination, and commercial facilitation services. LITC helps businesses find products, connect with trade partners, organize commercial information, and coordinate next steps. LITC is a finder, connector, coordinator, and facilitator.",
  },
  {
    icon: Truck,
    title: "Third-Party Services",
    content: "Shipping, customs, insurance, legal, tax, freight forwarding, carrier, and regulatory services may require qualified third-party providers. LITC may help identify and coordinate with such providers but does not perform regulated services unless expressly agreed in writing and through properly qualified parties.",
  },
  {
    icon: Users,
    title: "Buyer Responsibilities",
    content: "Unless separately agreed in writing, buyers are responsible for destination-side customs clearance, duties, taxes, import permits, port release, storage/demurrage, and final delivery. Buyers should consult with qualified customs brokers, freight forwarders, legal advisors, and tax professionals as needed.",
  },
  {
    icon: FileText,
    title: "Seller Responsibilities",
    content: "Sellers are responsible for accurate product information, product availability, agreed commercial terms, origin-side documentation, and any obligations they separately agree to in writing. Sellers should ensure their products meet applicable origin-country regulations and export requirements.",
  },
  {
    icon: AlertTriangle,
    title: "No Regulated Role Unless Agreed",
    content: "LITC is not the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing.",
    highlighted: true,
  },
  {
    icon: Scale,
    title: "No Legal, Tax, or Customs Advice",
    content: "This website and LITC's services provide general commercial information only and do not constitute legal, tax, customs, insurance, or regulatory advice. Parties should consult qualified professionals for legal, tax, customs, insurance, and regulatory matters.",
  },
];

export default function TradeResponsibilities() {
  return (
    <div>
      <PageHero
        title="Trade Roles and Responsibilities"
        description="Clear definitions of LITC's role, buyer responsibilities, seller responsibilities, and third-party service requirements."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {SECTIONS.map(({ icon: Icon, title, content, highlighted }) => (
            <Card key={title} className={`border-border/60 ${highlighted ? "border-accent/40 bg-accent/5" : ""}`}>
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${highlighted ? "bg-accent/20" : "bg-primary/5"}`}>
                    <Icon className={`w-5 h-5 ${highlighted ? "text-accent" : "text-primary"}`} />
                  </div>
                  <div>
                    <h2 className="font-semibold text-lg mb-3">{title}</h2>
                    <p className={`text-sm leading-relaxed ${highlighted ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                      {content}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <div className="bg-muted/60 border border-border rounded-lg p-6 mt-8">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Link International Trading Company provides sourcing support, buyer-seller connection support, trade coordination, and commercial facilitation services. LITC is not the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. Shipping, customs, insurance, legal, tax, and regulatory services may require qualified third-party providers.
            </p>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}