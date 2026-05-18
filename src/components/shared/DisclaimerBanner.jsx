import React from "react";
import { Shield } from "lucide-react";

export default function DisclaimerBanner() {
  return (
    <div className="bg-muted/60 border border-border rounded-lg p-4 mt-8">
      <div className="flex items-start gap-3">
        <Shield className="w-5 h-5 text-accent mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Link International Trading Company provides sourcing support, buyer-seller connection support, trade coordination, and commercial facilitation services. LITC is not the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. Shipping, customs, insurance, legal, tax, and regulatory services may require qualified third-party providers.
        </p>
      </div>
    </div>
  );
}