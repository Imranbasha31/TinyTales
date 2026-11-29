"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function FeaturedCollection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-4">
              Featured Collection
            </p>

            <h2 className="text-heading font-semibold text-[1.875rem] lg:text-[2.5rem] leading-[1.12] text-navy tracking-tight mb-5">
              Play More. Imagine More.
            </h2>

            <p className="text-text-body text-base lg:text-lg leading-relaxed max-w-[440px] mb-8">
              Open-ended wooden blocks, tactile puzzles, and pretend-play sets
              crafted to invite unhurried curiosity and lasting focus.
            </p>

            <Button variant="primary" size="lg" asChild>
              <Link href="/shop/toys">
                Shop Toys <ArrowRight size={15} />
              </Link>
            </Button>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-cream border border-navy/10">
              <Image
                src="https://images.unsplash.com/photo-1649843263763-c7a9e29d5ea2?w=1200&q=80&auto=format&fit=crop"
                alt="Wooden toys arranged neatly for open-ended play"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
