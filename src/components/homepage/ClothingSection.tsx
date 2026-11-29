"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";

const CLOTHING_LOOKS = [
  {
    title: "Baby Outfits",
    href: "/shop/baby-clothing",
    image:
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80&auto=format&fit=crop",
  },
  {
    title: "Casual Wear",
    href: "/shop/clothing",
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80&auto=format&fit=crop",
  },
];

export default function ClothingSection() {
  const clothing = products.filter(
    (p) => p.category === "Kids' Fashion" || p.category === "Baby Clothing"
  ) as Product[];

  return (
    <section className="py-16 lg:py-24 bg-background border-t border-navy/5">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial left column */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
              Apparel
            </p>
            <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight mb-4">
              Little Looks, Soft Fabrics
            </h2>
            <p className="text-text-body text-base leading-relaxed mb-8 max-w-[400px]">
              Breathable organic cotton and thoughtful everyday cuts made for
              first steps, naps, and afternoons outdoors.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {CLOTHING_LOOKS.map((look) => (
                <Link
                  key={look.title}
                  href={look.href}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-cream border border-navy/10 mb-2.5">
                    <Image
                      src={look.image}
                      alt={look.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                  </div>
                  <span className="text-xs font-medium text-navy group-hover:underline underline-offset-4">
                    {look.title}
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/shop/clothing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:opacity-70 transition-opacity"
            >
              Browse all clothing <ArrowRight size={14} />
            </Link>
          </div>

          {/* Right: product grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-5 lg:gap-7">
              {clothing.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} variant="default" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
