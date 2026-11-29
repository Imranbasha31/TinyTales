"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";

export default function BooksSection() {
  const books = products.filter(
    (p) =>
      p.category === "Storybooks" || p.category === "Learning & Education"
  ) as Product[];

  return (
    <section className="py-16 lg:py-24 bg-cream border-y border-navy/5">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-2">
              Reading Corner
            </p>
            <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight">
              Stories That Spark Imagination
            </h2>
          </div>
          <Link
            href="/shop/storybooks"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:opacity-70 transition-opacity"
          >
            View all books <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
          {books.map((product) => (
            <ProductCard key={product.id} product={product} variant="default" />
          ))}
        </div>
      </div>
    </section>
  );
}
