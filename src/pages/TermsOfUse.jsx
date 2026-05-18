import React from "react";
import PageHero from "../components/shared/PageHero";

export default function TermsOfUse() {
  return (
    <div>
      <PageHero title="Terms of Use" description="Last updated: January 2025" />
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Website Use</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This website is operated by Link International Trading Company LLC ("LITC"). By accessing or using this website, you agree to these Terms of Use. If you do not agree, please do not use this website. LITC reserves the right to modify these terms at any time.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">No Professional, Legal, Tax, or Customs Advice</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The information on this website is provided for general commercial and informational purposes only. Nothing on this website constitutes legal, tax, customs, insurance, regulatory, or professional advice. You should consult qualified professionals for specific legal, tax, customs, insurance, and regulatory matters.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Trade Role Limitation</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                LITC is not the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. LITC provides sourcing support, buyer-seller connection support, trade coordination, and commercial facilitation services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Third-Party Services</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Shipping, customs, insurance, legal, tax, freight forwarding, carrier, and regulatory services may require qualified third-party providers. LITC may help coordinate with such providers but does not guarantee their services, pricing, performance, or availability. Your relationship with any third-party provider is separate from your relationship with LITC.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">No Guarantee of Transaction Outcome</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                LITC does not guarantee product availability, buyer interest, seller acceptance, pricing, shipping feasibility, customs clearance, or transaction completion. Submitting an inquiry starts a review and coordination process, not a binding agreement.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Limitation of Liability</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To the fullest extent permitted by applicable law, LITC shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from or related to the use of this website, any trade facilitation services, any third-party provider services, or any transaction coordinated through LITC. LITC's liability, if any, shall be limited to the fees actually paid to LITC for the specific service at issue.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Intellectual Property</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All content on this website, including text, graphics, logos, and design elements, is the property of Link International Trading Company LLC or its licensors and is protected by applicable intellectual property laws.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Governing Law</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                These Terms of Use are governed by the laws of the State of Texas, United States of America, without regard to conflict of law principles.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-3">Contact Information</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Link International Trading Company LLC<br />

                Email: <a href="mailto:Info@LinkInternational.us" className="text-accent hover:underline">Info@LinkInternational.us</a><br />
                Phone: <a href="tel:+18324320224" className="text-accent hover:underline">1-832-432-0224</a><br />
                Magnolia, Texas 77354
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}