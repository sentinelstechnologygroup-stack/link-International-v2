import React from "react";
import { FileText, ShoppingCart, Package, HelpCircle, Phone, Shield } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import ResourceCard from "../components/shared/ResourceCard";
import ContactCTA from "../components/shared/ContactCTA";

export default function Resources() {
  return (
    <div>
      <PageHero
        title="Resources & Document Center"
        description="Access buyer resources, seller resources, trade responsibility summaries, FAQs, and other practical trade facilitation documents."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold mb-2">Buyer Resources</h2>
            <p className="text-sm text-muted-foreground">Documents, forms, and guides for buyers.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            <ResourceCard icon={FileText} title="Buyer Inquiry Form" description="Submit product needs, quantity, destination, timing, and sourcing requirements so LITC can review the opportunity." buttonLabel="Start Buyer Inquiry" linkTo="/buyers" />
            <ResourceCard icon={ShoppingCart} title="Product Sourcing Request Checklist" description="A practical checklist to help buyers define product specifications, volume, destination requirements, and budget considerations." buttonLabel="View Buyer Checklist" linkTo="/resources/buyers/checklist" />
            <ResourceCard icon={Shield} title="Buyer Responsibility Summary" description="A plain-language summary of buyer destination-side responsibilities including customs, duties, taxes, and delivery." buttonLabel="Review Buyer Responsibilities" linkTo="/resources/buyers/responsibilities" />
          </div>

          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold mb-2">Seller Resources</h2>
            <p className="text-sm text-muted-foreground">Documents, forms, and guides for sellers.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            <ResourceCard icon={FileText} title="Seller Inquiry Form" description="Submit product availability, origin country, minimum order quantity, target markets, and documentation readiness." buttonLabel="Start Seller Inquiry" linkTo="/sellers" />
            <ResourceCard icon={Package} title="Seller Product Submission Checklist" description="A checklist to help sellers prepare product descriptions, specs, pricing, origin info, and commercial terms." buttonLabel="View Seller Checklist" linkTo="/resources/sellers/checklist" />
            <ResourceCard icon={Shield} title="Seller Responsibility Summary" description="Explains that sellers are responsible for accurate product info, origin-side documentation, and agreed terms." buttonLabel="Review Seller Responsibilities" linkTo="/resources/sellers/responsibilities" />
          </div>

          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold mb-2">General Resources</h2>
            <p className="text-sm text-muted-foreground">Trade responsibility summaries, FAQ, and contact information.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <ResourceCard icon={Shield} title="Trade Responsibilities" description="Clear definitions of LITC's role, buyer responsibilities, seller responsibilities, and third-party service needs." buttonLabel="Review Trade Responsibilities" linkTo="/trade-responsibilities" />
            <ResourceCard icon={HelpCircle} title="Frequently Asked Questions" description="Answers about sourcing, shipping coordination, customs, documentation, and LITC's facilitation role." buttonLabel="View FAQ" linkTo="/faq" />
            <ResourceCard icon={Phone} title="Contact LITC" description="Reach LITC to discuss a sourcing opportunity, trade connection, or general inquiry." buttonLabel="Contact LITC" linkTo="/contact" />
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}