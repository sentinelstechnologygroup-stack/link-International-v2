import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ContactCTA({
  headline = "Ready to discuss a sourcing or trade opportunity?",
  primaryLabel = "Request Product Sourcing Support",
  primaryLink = "/buyers",
  secondaryLabel = "Contact LITC",
  secondaryLink = "/contact",
}) {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6">
          {headline}
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to={primaryLink}>{primaryLabel}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            <Link to={secondaryLink}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}