import React from "react";
import { FileText, ClipboardList, Shield, BookOpen, ListChecks } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import ResourceCard from "../../components/shared/ResourceCard";
import ContactCTA from "../../components/shared/ContactCTA";

export default function BuyerResources() {
  return (
    <div>
      <PageHero
        title="Buyer Resources"
        description="Access buyer-facing documents, forms, checklists, and guidance to help you prepare for product sourcing and trade coordination."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ResourceCard
              icon={FileText}
              title="Buyer Inquiry Form"
              description="Submit product needs, quantity, destination, timing, and sourcing requirements so LITC can review the opportunity and determine possible next steps."
              buttonLabel="Start Buyer Inquiry"
              linkTo="/buyers"
            />
            <ResourceCard
              icon={ClipboardList}
              title="Product Sourcing Request Checklist"
              description="A practical checklist to help buyers define product specifications, estimated volume, destination requirements, timing, and budget considerations before sourcing begins."
              buttonLabel="View Buyer Checklist"
              linkTo="/resources/buyers/checklist"
            />
            <ResourceCard
              icon={Shield}
              title="Buyer Responsibility Summary"
              description="A plain-language summary explaining that buyers are generally responsible for destination-side customs clearance, duties, taxes, import permits, port release, storage/demurrage, and final delivery unless separately agreed in writing."
              buttonLabel="Review Buyer Responsibilities"
              linkTo="/resources/buyers/responsibilities"
            />
            <ResourceCard
              icon={BookOpen}
              title="Trade Facilitation Overview"
              description="Explains LITC's role as a sourcing and commercial facilitation company, including what LITC supports and what requires third-party providers."
              buttonLabel="View Trade Facilitation Overview"
              linkTo="/resources/buyers/facilitation-overview"
            />
            <ResourceCard
              icon={ListChecks}
              title="Required Information for Product Sourcing"
              description="Outlines the information buyers should provide, including product type, specs, quantity, destination country, timeline, supplier preferences, and documentation needs."
              buttonLabel="View Required Information"
              linkTo="/resources/buyers/required-info"
            />
          </div>
        </div>
      </section>

      <ContactCTA
        headline="Ready to start a buyer inquiry?"
        primaryLabel="Start Buyer Inquiry"
        primaryLink="/buyers"
      />
    </div>
  );
}