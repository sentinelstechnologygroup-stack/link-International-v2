import React from "react";

export default function SectionHeading({ label, title, description, centered = true, light = false }) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} mb-10 md:mb-14`}>
      {label && (
        <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${light ? "text-accent" : "text-accent"}`}>
          {label}
        </p>
      )}
      <h2 className={`font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight ${light ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {description}
        </p>
      )}
    </div>
  );
}