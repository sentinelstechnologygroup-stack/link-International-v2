import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "./PageHero";
import DisclaimerBanner from "./DisclaimerBanner";

export default function DocumentPage({ title, subtitle, audience, sections, ctaLabel, ctaLink, backLabel, backLink }) {
  return (
    <div>
      <PageHero title={title} description={subtitle} />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {backLink && (
            <Link to={backLink} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              {backLabel || "Back"}
            </Link>
          )}

          {audience && (
            <div className="bg-muted/50 border border-border rounded-lg p-4 mb-8">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Who this is for: </span>
                {audience}
              </p>
            </div>
          )}

          <div className="space-y-8">
            {sections.map(({ heading, content, items }, i) => (
              <div key={i}>
                {heading && <h2 className="font-display text-xl font-semibold mb-3">{heading}</h2>}
                {content && <p className="text-sm text-muted-foreground leading-relaxed mb-3">{content}</p>}
                {items && (
                  <ul className="space-y-2 ml-1">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <DisclaimerBanner />

          {ctaLabel && ctaLink && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to={ctaLink}>
                  {ctaLabel} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Contact LITC</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}