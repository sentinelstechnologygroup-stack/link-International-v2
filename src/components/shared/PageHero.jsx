import React from "react";

export default function PageHero({ title, description, children }) {
  return (
    <section className="relative bg-primary pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,168,76,0.08)_0%,_transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg text-white/70 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}