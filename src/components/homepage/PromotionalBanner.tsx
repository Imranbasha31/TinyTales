"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromotionalBanner() {
  return (
    <section className="py-12 lg:py-16 bg-background">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="rounded-2xl bg-navy text-white px-6 sm:px-12 py-14 lg:py-20 text-center">
          <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.16em] text-white/60 mb-4">
            Seasonal Edit
          </p>

          <h2 className="text-heading font-semibold text-[1.75rem] sm:text-[2.25rem] lg:text-[2.75rem] leading-[1.12] tracking-tight max-w-xl mx-auto mb-4 text-balance">
            Make Every Little Moment Special.
          </h2>

          <p className="text-white/75 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
            Discover small-batch gifts, heirloom wooden toys, and organic cotton sets.
          </p>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white text-navy text-sm font-medium hover:bg-cream transition-colors"
          >
            Explore the Collection <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
