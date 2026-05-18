import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <Card className="group hover:shadow-md transition-all duration-300 border-border/60 h-full">
      <CardContent className="p-6">
        <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        <h3 className="font-semibold text-base mb-2 text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}