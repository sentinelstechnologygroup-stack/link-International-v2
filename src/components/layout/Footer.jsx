import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  Company: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Process", path: "/process" },
    { label: "Contact", path: "/contact" },
  ],
  "Trade Partners": [
    { label: "Buyers", path: "/buyers" },
    { label: "Sellers", path: "/sellers" },
    { label: "Buyer Resources", path: "/resources/buyers" },
    { label: "Seller Resources", path: "/resources/sellers" },
  ],
  Resources: [
    { label: "FAQ", path: "/faq" },
    { label: "Trade Responsibilities", path: "/trade-responsibilities" },
    { label: "Resources Center", path: "/resources" },
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms of Use", path: "/terms-of-use" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/images/logo/litc-logo.png"
                  alt="Link International Trading Company LLC"
                  className="h-12 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="space-y-3 text-sm text-primary-foreground/75">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <span>Magnolia, Texas 77354</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-accent" />
                <a
                  href="mailto:Info@LinkInternational.us"
                  className="hover:text-accent transition-colors"
                >
                  Info@LinkInternational.us
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-accent" />
                <a
                  href="tel:+18324320224"
                  className="hover:text-accent transition-colors"
                >
                  1-832-432-0224
                </a>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-sm mb-4 text-accent">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <p className="text-xs text-primary-foreground/50 leading-relaxed max-w-4xl">
            Link International Trading Company provides sourcing support,
            buyer-seller connection support, trade coordination, and commercial
            facilitation services. LITC is not the buyer, seller, manufacturer,
            shipper, carrier, freight forwarder, customs broker, importer of
            record, or exporter of record unless expressly agreed in writing.
            Shipping, customs, insurance, legal, tax, and regulatory services
            may require qualified third-party providers.
          </p>

          <p className="text-xs text-primary-foreground/40 mt-4">
            © {new Date().getFullYear()} Link International Trading Company LLC.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}