import React from "react";
import { Search, Users, Globe, Package, FileText, Truck, Handshake, BarChart3 } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import ContactCTA from "../components/shared/ContactCTA";
import DisclaimerBanner from "../components/shared/DisclaimerBanner";

const SERVICES = [
  {
    icon: Search,
    title: "Product Sourcing Support",
    description: "LITC helps businesses identify potential product sources, supplier options, and commercial pathways for requested goods.",
    details: "Whether you need raw materials, finished products, or specialized components, LITC can help research available options, identify potential suppliers, and organize the initial commercial information needed to move forward. LITC does not guarantee product availability or pricing, but works to connect buyers with potential sources.",
  },
  {
    icon: Users,
    title: "Buyer and Seller Connection",
    description: "LITC helps connect businesses with potential trade partners, buyers, sellers, and suppliers.",
    details: "Finding the right trade partner is often the hardest part of international commerce. LITC helps organize introductions, facilitate communication, and coordinate the exchange of commercial information between interested parties. LITC does not guarantee transaction completion but supports the connection process.",
  },
  {
    icon: Globe,
    title: "Supplier Discovery",
    description: "LITC supports supplier research, initial screening, and commercial coordination.",
    details: "LITC can help identify potential suppliers based on product type, origin, volume requirements, and commercial considerations. This includes initial research, contact coordination, and organizing relevant product and pricing information for buyer review. LITC does not certify or guarantee supplier quality or performance.",
  },
  {
    icon: Package,
    title: "Procurement Coordination",
    description: "LITC helps organize product details, quantities, commercial requirements, communication, and next steps between involved parties.",
    details: "From initial product specifications to quantity confirmation and commercial terms, LITC helps organize the procurement conversation. This includes coordinating between buyers and sellers, organizing product details, and helping ensure both parties have the information needed to proceed. LITC does not act as the purchasing agent unless separately agreed.",
  },
  {
    icon: FileText,
    title: "Trade Documentation Support",
    description: "LITC may help organize and coordinate commercial documentation with qualified third-party providers as needed.",
    details: "International trade often requires commercial invoices, packing lists, certificates of origin, and other documentation. LITC can help organize and coordinate this documentation but does not provide legal, tax, customs brokerage, or regulated compliance services unless separately agreed and properly qualified third-party providers are involved.",
  },
  {
    icon: Truck,
    title: "Shipping Coordination Support",
    description: "LITC can help coordinate communication with qualified third-party shipping, freight, carrier, or logistics providers.",
    details: "LITC may help identify shipping options, coordinate quotes, and organize communication with qualified freight, carrier, or logistics providers. LITC is not the shipper, carrier, freight forwarder, or customs broker unless expressly agreed in writing. All regulated shipping and logistics services are handled by qualified third-party providers.",
  },
  {
    icon: Handshake,
    title: "Third-Party Logistics Coordination",
    description: "LITC may help connect parties with qualified logistics or trade-service providers for transportation, customs, insurance, or other regulated needs.",
    details: "When a trade opportunity requires specialized services — such as freight forwarding, customs brokerage, cargo insurance, or warehouse coordination — LITC can help identify and connect parties with qualified third-party providers. LITC does not perform these regulated services directly unless expressly agreed.",
  },
  {
    icon: BarChart3,
    title: "Commercial Facilitation",
    description: "LITC helps support communication, organization, and coordination between buyers, sellers, suppliers, and service providers.",
    details: "Commercial facilitation is the core of what LITC does. From the first inquiry through coordinated next steps, LITC helps organize communication, support introductions, coordinate documentation, and keep the commercial process moving forward between all involved parties.",
  },
];

export default function Services() {
  return (
    <div>
      <PageHero
        title="Trade Facilitation Services"
        description="LITC provides sourcing support, buyer-seller connection, procurement coordination, and commercial facilitation — helping businesses navigate international trade through coordination and qualified third-party partners."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Services"
            title="Practical trade support for real businesses."
            description="Each service is designed to support and coordinate — not to replace qualified regulated providers."
          />
          <div className="space-y-8">
            {SERVICES.map(({ icon: Icon, title, description, details }, i) => (
              <div
                key={title}
                className={`grid lg:grid-cols-12 gap-6 items-start p-6 md:p-8 rounded-xl border border-border/60 bg-card ${
                  i % 2 === 0 ? "" : "lg:flex-row-reverse"
                }`}
              >
                <div className="lg:col-span-1 flex lg:justify-center">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div className="lg:col-span-11">
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-muted-foreground font-medium text-sm mb-3">{description}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{details}</p>
                </div>
              </div>
            ))}
          </div>
          <DisclaimerBanner />
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}