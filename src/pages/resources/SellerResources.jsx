import React from "react";
import { FileText, ClipboardList, Shield, Globe, Users } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import ResourceCard from "../../components/shared/ResourceCard";
import ContactCTA from "../../components/shared/ContactCTA";

export default function SellerResources() {
  return (
    <div>
      <PageHero
        title="Seller Resources"
        description="Access seller-facing documents, forms, checklists, and guidance to help you prepare product offerings and connect with potential buyers."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ResourceCard
              icon={FileText}
              title="Seller Inquiry Form"
              description="Submit product availability, origin country, minimum order quantity, target markets, documentation readiness, and buyer requirements."
              buttonLabel="Start Seller Inquiry"
              linkTo="/sellers"
            />
            <ResourceCard
              icon={ClipboardList}
              title="Seller Product Submission Checklist"
              description="A checklist to help sellers prepare product descriptions, specifications, pricing structure, origin information, availability, packaging details, and commercial terms."
              buttonLabel="View Seller Checklist"
              linkTo="/resources/sellers/checklist"
            />
            <ResourceCard
              icon={Globe}
              title="Export Readiness Guide"
              description="Helps sellers understand what information may be needed before connecting with buyers, including documentation status, product availability, origin details, and commercial readiness."
              buttonLabel="View Export Readiness Guide"
              linkTo="/resources/sellers/export-readiness"
            />
            <ResourceCard
              icon={Shield}
              title="Seller Responsibility Summary"
              description="Explains that sellers are responsible for accurate product information, availability, agreed commercial terms, origin-side documentation, and obligations they separately agree to."
              buttonLabel="Review Seller Responsibilities"
              linkTo="/resources/sellers/responsibilities"
            />
            <ResourceCard
              icon={Users}
              title="Trade Partner Introduction Overview"
              description="Explains how LITC may help organize introductions, communication, and next steps between buyers, sellers, suppliers, and trade-service providers."
              buttonLabel="View Introduction Process"
              linkTo="/resources/sellers/introduction-process"
            />
          </div>
        </div>
      </section>

      <ContactCTA
        headline="Ready to connect your products with buyers?"
        primaryLabel="Start Seller Inquiry"
        primaryLink="/sellers"
      />
    </div>
  );
}