import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PageHero from "../components/shared/PageHero";
import InquiryForm from "../components/shared/InquiryForm";

const CONTACT_FIELDS = [
  {
    name: "name",
    label: "Full Name",
    required: true,
    placeholder: "Your full name",
  },
  {
    name: "company",
    label: "Company",
    required: true,
    placeholder: "Company name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "you@company.com",
  },
  {
    name: "phone",
    label: "Phone",
    placeholder: "+1 (555) 000-0000",
  },
  {
    name: "role",
    label: "I am a",
    type: "select",
    required: true,
    options: ["Buyer", "Seller", "Supplier", "Service Provider", "Other"],
  },
  {
    name: "inquiryType",
    label: "Inquiry Type",
    type: "select",
    required: true,
    options: [
      "Product Sourcing Support",
      "Buyer/Seller Connection",
      "Supplier Discovery",
      "Procurement Coordination",
      "Shipping Coordination Support",
      "Trade Documentation Support",
      "General Inquiry",
    ],
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    required: true,
    placeholder: "Describe your trade inquiry or question...",
    fullWidth: true,
  },
];

const CONSENT_TEXT =
  "I understand that LITC provides sourcing, coordination, and commercial facilitation services and does not act as the buyer, seller, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing.";

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "Info@LinkInternational.us",
    href: "mailto:Info@LinkInternational.us",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "1-832-432-0224",
    href: "tel:+18324320224",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Magnolia, Texas 77354",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "1–2 business days",
  },
];

export default function Contact() {
  return (
    <div>
      <PageHero
        title="Contact Link International Trading Company"
        description="Reach out to discuss a sourcing opportunity, trade connection, or general inquiry."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold mb-6">
                Get in Touch
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Whether you're a buyer looking for products, a seller seeking
                commercial opportunities, or a business exploring international
                trade support, LITC is ready to review your inquiry.
              </p>

              <div className="space-y-4">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <Card key={label} className="border-border/60">
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">
                          {label}
                        </p>

                        {href ? (
                          <a
                            href={href}
                            className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">
                            {value}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <p className="text-xs text-muted-foreground mt-6">
                Link International Trading Company LLC
              </p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-semibold text-lg mb-4">Send an Inquiry</h3>

              <InquiryForm
                fields={CONTACT_FIELDS}
                consentText={CONSENT_TEXT}
                submitLabel="Submit Inquiry"
                formName="contact"
                formAction="https://formspree.io/f/mqejkblv"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}