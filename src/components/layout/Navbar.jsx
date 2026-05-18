import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Buyers", path: "/buyers" },
  { label: "Sellers", path: "/sellers" },
  { label: "Process", path: "/process" },
  {
    label: "Resources",
    path: "/resources",
    children: [
      { label: "Buyer Resources", path: "/resources/buyers" },
      { label: "Seller Resources", path: "/resources/sellers" },
      { label: "FAQ", path: "/faq" },
      { label: "Trade Responsibilities", path: "/trade-responsibilities" },
    ],
  },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md border-b border-border"
          : "bg-transparent"
      }`}
    >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
              <Link to="/" className="flex items-center shrink-0">
                <img
                  src="/images/logo/litc-logo.png"
                  alt="Link International Trading Company"
                  className="h-10 lg:h-12 w-auto object-contain"
                />
              </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        scrolled
                          ? `${item.children.some((c) => isActive(c.path)) ? "text-accent" : "text-foreground hover:bg-muted"}`
                          : `${item.children.some((c) => isActive(c.path)) ? "text-accent" : "text-white hover:bg-white/10"}`
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-52">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.path} asChild>
                        <Link to={child.path} className="cursor-pointer">
                          {child.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    scrolled
                      ? `${isActive(item.path) ? "text-accent" : "text-foreground hover:bg-muted"}`
                      : `${isActive(item.path) ? "text-accent" : "text-white hover:bg-white/10"}`
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button asChild variant="outline" size="sm" className={scrolled ? "" : "border-white/30 text-white hover:bg-white/10"}>
              <Link to="/buyers">Buyer Inquiry</Link>
            </Button>
            <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Contact LITC</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-md transition-colors ${
              scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className={`block px-6 py-2.5 text-sm rounded-md transition-colors ${
                        isActive(child.path)
                          ? "bg-primary/5 text-accent font-medium"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2.5 text-sm rounded-md transition-colors ${
                    isActive(item.path)
                      ? "bg-primary/5 text-accent font-medium"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-4 flex flex-col gap-2 border-t border-border">
              <Button asChild variant="outline" className="w-full">
                <Link to="/buyers">Buyer Inquiry</Link>
              </Button>
              <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/contact">Contact LITC</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}