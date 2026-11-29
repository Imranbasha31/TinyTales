"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-2">
              Reviews
            </p>
            <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight">
              Little Smiles, Happy Parents
            </h2>
          </div>
          <p className="text-text-body text-sm lg:text-base max-w-sm">
            Notes from families who shop with TinyTales across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-xl bg-white border border-navy/10 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={13}
                      fill={n <= t.rating ? "currentColor" : "none"}
                      className={n <= t.rating ? "text-navy" : "text-navy/15"}
                    />
                  ))}
                </div>
                <p className="text-text-body text-sm sm:text-base leading-relaxed mb-7">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-navy/10">
                <div className="w-9 h-9 rounded-full bg-cream border border-navy/10 flex items-center justify-center overflow-hidden shrink-0">
                  {t.image ? (
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-navy font-heading font-semibold text-xs">
                      {t.name.split(" ")[0][0]}
                    </span>
                  )}
                </div>
                <div>
                  <span className="font-heading font-medium text-navy text-sm block leading-tight">
                    {t.name}
                  </span>
                  <span className="text-text-muted text-xs">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
