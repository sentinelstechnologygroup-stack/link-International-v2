import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, ShieldCheck, Handshake, HeartHandshake } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import ContactCTA from "../components/shared/ContactCTA";

const DIFFERENTIATORS = [
  { icon: Users, title: "Connection-Focused", description: "LITC's core value is helping the right buyers and sellers find each other across global markets." },
  { icon: Target, title: "Coordination-Minded", description: "LITC organizes the commercial process — from inquiry to introduction to coordinated next steps." },
  { icon: ShieldCheck, title: "Clear Responsibility Boundaries", description: "LITC clearly defines its role and does not claim to perform regulated services unless separately agreed." },
  { icon: Handshake, title: "Third-Party Provider Friendly", description: "LITC works alongside qualified logistics, customs, legal, and trade-service providers — not in place of them." },
  { icon: HeartHandshake, title: "Buyer & Seller Support", description: "LITC supports both sides of the trade relationship with practical coordination and communication support." },
];

export default function About() {
  return (
    <div>
      <PageHero
        title="About Link International Trading Company"
        description="LITC helps businesses connect across global trade channels through sourcing support, buyer-seller connection, procurement coordination, documentation organization, and shipping coordination support."
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-6">
                Built for practical international trade support.
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Link International Trading Company LLC is a sourcing and trade facilitation company that helps businesses find products, connect with buyers and sellers, and coordinate the movement of goods through qualified logistics and trade-service partners.
                </p>
                <p>
                  Based in Magnolia, Texas, LITC was founded on the belief that international trade works best when the right parties are connected, communication is organized, and responsibilities are clearly defined.
                </p>
                <p>
                  LITC does not act as the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. Instead, LITC focuses on what it does best: finding opportunities, making connections, and coordinating commercial next steps.
                </p>
                <p>
                  The company values practical communication, reliable coordination, responsible trade practices, and clear commercial roles between all parties.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link to="/services">View Our Services</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact">Contact LITC</Link>
                </Button>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="images/about/01.png"
                alt="International trade documentation and commercial paperwork on a professional desk"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Approach"
            title="What makes LITC different?"
            description="LITC is built around connection, coordination, and clear responsibility — not overreach."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENTIATORS.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="border-border/60 hover:shadow-md transition-all h-full">
                <CardContent className="p-6">
                  <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}