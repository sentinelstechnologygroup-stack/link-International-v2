import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ResourceCard({ icon: Icon, title, description, buttonLabel, linkTo }) {
  return (
    <Card className="h-full flex flex-col border-border/60 hover:shadow-md transition-all">
      <CardContent className="p-6 flex flex-col flex-1">
        <div className="w-11 h-11 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-base mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{description}</p>
        <Button asChild variant="outline" size="sm" className="w-fit group">
          <Link to={linkTo}>
            {buttonLabel}
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}