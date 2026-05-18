import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search, Users, Globe, Package, FileText, Truck,
  Handshake, ShieldCheck, ArrowRight, CheckCircle,
  Building2, ShoppingCart, BarChart3, ClipboardList
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeading from "../components/shared/SectionHeading";
import ServiceCard from "../components/shared/ServiceCard";
import ContactCTA from "../components/shared/ContactCTA";

const TRUST_POINTS = [
  { icon: Search, label: "Product Sourcing Support" },
  { icon: Users, label: "Buyer-Seller Connection" },
  { icon: ClipboardList, label: "Procurement Coordination" },
  { icon: Truck, label: "Shipping Coordination Support" },
];

const SERVICES = [
  { icon: Search, title: "Product Sourcing Support", description: "LITC helps businesses identify potential product sources, supplier options, and commercial pathways for requested goods." },
  { icon: Users, title: "Buyer & Seller Connection", description: "LITC helps connect businesses with potential trade partners, buyers, sellers, and suppliers across international markets." },
  { icon: Globe, title: "Supplier Discovery", description: "LITC supports supplier research, initial screening, and commercial coordination to find qualified trade partners." },
  { icon: Package, title: "Procurement Coordination", description: "LITC helps organize product details, quantities, commercial requirements, and communication between involved parties." },
  { icon: FileText, title: "Trade Documentation Support", description: "LITC may help organize and coordinate commercial documentation with qualified third-party providers as needed." },
  { icon: Truck, title: "Shipping Coordination Support", description: "LITC can help coordinate communication with qualified third-party shipping, freight, carrier, or logistics providers." },
  { icon: Handshake, title: "Third-Party Logistics Coordination", description: "LITC may help connect parties with qualified logistics or trade-service providers for transportation and other needs." },
  { icon: BarChart3, title: "Commercial Facilitation", description: "LITC helps support communication, organization, and coordination between buyers, sellers, suppliers, and service providers." },
];

const WHO_WE_HELP = [
  { icon: ShoppingCart, title: "Buyers Looking for Products", description: "Connect with sellers and suppliers for the products your business needs." },
  { icon: Building2, title: "Sellers Seeking Qualified Buyers", description: "Present your products to potential buyers and commercial opportunities." },
  { icon: Globe, title: "Businesses Exploring International Markets", description: "Get support navigating international sourcing and trade connections." },
  { icon: Search, title: "Companies Needing Sourcing Support", description: "Identify product sources and supplier options for your procurement needs." },
  { icon: Handshake, title: "Organizations Needing Partner Coordination", description: "Coordinate with qualified logistics and trade-service providers." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Submit Your Request", description: "Share your sourcing or trade request with LITC for initial review." },
  { step: "02", title: "Opportunity Review", description: "LITC reviews the product, market, and commercial requirements." },
  { step: "03", title: "Partner Identification", description: "LITC helps identify potential buyers, sellers, suppliers, or trade partners." },
  { step: "04", title: "Coordination & Introductions", description: "LITC supports introductions, coordination, and documentation organization." },
  { step: "05", title: "Third-Party Services", description: "Qualified third-party providers handle regulated logistics, customs, insurance, tax, legal, or transportation services as needed." },
];

const FAQ_ITEMS = [
  {
    q: "What does LITC do?",
    a: "Link International Trading Company provides sourcing support, buyer-seller connection support, procurement coordination, trade documentation support, shipping coordination support, third-party provider coordination, and commercial facilitation. LITC helps businesses find products, connect with trade partners, and coordinate support through qualified providers.",
  },
  {
    q: "Is LITC the buyer, seller, importer, or exporter?",
    a: "No. LITC is not the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. LITC generally acts as a sourcing, connection, coordination, and commercial facilitation company.",
  },
  {
    q: "Who handles customs, duties, and destination costs?",
    a: "Unless separately agreed in writing, the buyer is responsible for destination-side customs clearance, duties, taxes, import permits, port release, storage/demurrage, and final delivery. These services may require qualified third-party providers such as licensed customs brokers.",
  },
  {
    q: "Can LITC help both buyers and sellers?",
    a: "Yes. LITC helps buyers identify product options, connect with sellers or suppliers, and organize next steps. LITC also helps sellers present product opportunities and connect with potential buyers and trade partners.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="\images\hero\home-hero-01.png"
            alt="Global trade port with cargo ships and shipping containers at dawn"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary from-0% via-primary/85 via-40% to-transparent to-85%" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
              Sourcing & Trade Facilitation
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-white leading-tight">
              Helping Buyers and Sellers Connect Across Global Markets
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl">
              Link International Trading Company helps businesses source products, connect with qualified trade partners, and coordinate shipping support through trusted third-party providers.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8">
                <Link to="/buyers">Find Product Support</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base px-8">
                <Link to="/sellers">Connect With Trade Partners</Link>
              </Button>
            </div>
          </div>

          {/* Trust strip */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/10">
                <Icon className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm text-white/80 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Opportunity */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="The Opportunity"
                title="International trade is easier with the right connections."
                description="Businesses often struggle to find reliable suppliers, qualified buyers, trade contacts, documentation guidance, and shipping coordination partners. LITC helps organize the process and connect the right parties."
                centered={false}
              />
              <div className="space-y-4">
                {["Identify product sources and supplier options", "Connect with qualified buyers and trade partners", "Organize commercial information and documentation", "Coordinate with third-party logistics and service providers"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="images/home/01.png"
                alt="Business professionals discussing international trade partnership"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Help With"
            title="Sourcing, connection, and trade coordination support."
            description="LITC supports and coordinates across the trade process — connecting businesses with the right partners and organizing commercial next steps."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link to="/services">
                View All Services <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Who We Help"
            title="Supporting buyers, sellers, and businesses worldwide."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_WE_HELP.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="border-border/60 hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-base mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="images/hero/home-hero-02.png"
            alt="Global trade routes connecting major ports worldwide"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="How It Works"
            title="From inquiry to coordinated next steps."
            description="LITC organizes the sourcing and coordination process so businesses can focus on their commercial goals."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map(({ step, title, description }) => (
              <div key={step} className="text-center lg:text-left">
                <span className="text-accent font-display text-3xl font-bold">{step}</span>
                <h3 className="font-semibold text-white mt-2 mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/process">View Detailed Process</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Responsibility Clarity */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted/50 border border-border rounded-2xl p-8 md:p-12 max-w-4xl mx-auto text-center">
            <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-5" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">
              Clear Roles. Clear Responsibilities.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
              LITC helps coordinate sourcing and trade connections, but regulated services such as shipping, customs clearance, freight forwarding, insurance, tax, legal, importing, and exporting may require qualified third-party providers or separate written agreements.
            </p>
            <Button asChild variant="outline">
              <Link to="/trade-responsibilities">Review Trade Responsibilities</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="FAQ"
            title="Common Questions Before You Start"
          />
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-medium text-sm py-4">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link to="/faq">View All FAQs <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <ContactCTA />
    </div>
  );
}