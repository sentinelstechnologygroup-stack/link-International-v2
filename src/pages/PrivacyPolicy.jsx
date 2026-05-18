import React from "react";
import PageHero from "../components/shared/PageHero";

export default function PrivacyPolicy() {
  return (
    <div>
      <PageHero title="Privacy Policy" description="Last updated: January 2025" />
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-sm prose-slate max-w-none">
          <h2 className="font-display text-xl font-semibold mb-3">Information We Collect</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Link International Trading Company LLC ("LITC," "we," "our") may collect information you voluntarily provide through our website, including:
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground mb-6 list-disc ml-5">
            <li>Contact information (name, email address, phone number, company name)</li>
            <li>Business inquiry information (product details, sourcing requirements, trade needs)</li>
            <li>Contact form submissions and inquiry form submissions</li>
            <li>Communication records related to trade facilitation inquiries</li>
          </ul>

          <h2 className="font-display text-xl font-semibold mb-3">How We Use Information</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">We use collected information to:</p>
          <ul className="space-y-2 text-sm text-muted-foreground mb-6 list-disc ml-5">
            <li>Respond to inquiries and provide sourcing and trade facilitation support</li>
            <li>Coordinate with buyers, sellers, suppliers, and trade-service providers as part of our facilitation services</li>
            <li>Communicate about trade opportunities, services, and relevant updates</li>
            <li>Improve our website and services</li>
          </ul>

          <h2 className="font-display text-xl font-semibold mb-3">Third-Party Service Providers</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            In the course of providing trade facilitation services, LITC may share relevant commercial information with qualified third-party service providers, potential trade partners, and other parties involved in the facilitation process. We do not sell personal information to unrelated third parties for marketing purposes.
          </p>

          <h2 className="font-display text-xl font-semibold mb-3">No Sale of Personal Information</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            LITC does not sell personal information to third parties for their own marketing or advertising purposes.
          </p>

          <h2 className="font-display text-xl font-semibold mb-3">Data Security</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            We take reasonable measures to protect the information you provide. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="font-display text-xl font-semibold mb-3">Cookies and Website Analytics</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Our website may use standard cookies and analytics tools to understand website usage and improve the user experience. You can manage cookie preferences through your browser settings.
          </p>

          <h2 className="font-display text-xl font-semibold mb-3">Contact Information</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-2">
            If you have questions about this Privacy Policy, please contact us:
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Link International Trading Company LLC<br />
            Email: <a href="mailto:Info@LinkInternational.us" className="text-accent hover:underline">Info@LinkInternational.us</a><br />
            Phone: <a href="tel:+18324320224" className="text-accent hover:underline">1-832-432-0224</a><br />
            Address: Magnolia, Texas 77354
          </p>
        </div>
      </section>
    </div>
  );
}