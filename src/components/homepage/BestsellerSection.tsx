"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { products as fallbackProducts } from "@/data/products";
import type { Product } from "@/types";

const STATIC_BESTSELLERS = fallbackProducts
  .filter((p) => p.badge === "bestseller")
  .slice(0, 8) as Product[];

export default function BestsellerSection() {
  const [bestsellers, setBestsellers] = React.useState<Product[]>(
    STATIC_BESTSELLERS.length > 0
      ? STATIC_BESTSELLERS
      : (fallbackProducts.slice(0, 4) as Product[])
  );

  React.useEffect(() => {
    const fetchBestsellers = async () => {
      try {
        const res = await fetch("/api/products/bestsellers?limit=8");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const normalized: Product[] = data.map((p: any) => {
              const fb = fallbackProducts.find((f) => f.name === p.name || f.id === p.id);
              const imageUrls = Array.isArray(p.images)
                ? p.images
                    .map((img: any) => (typeof img === "string" ? img : img?.url))
                    .filter(Boolean)
                : fb?.images || [];
              return {
                id: p.id || fb?.id || String(p._id),
                name: p.name,
                category: p.category,
                price: p.price,
                originalPrice: p.originalPrice,
                discount: p.discount,
                rating: typeof p.rating === "number" ? p.rating : 5,
                reviews: typeof p.reviews === "number" ? p.reviews : p.reviewCount ?? 0,
                image: p.image || imageUrls[0] || fb?.image || "/placeholder.svg",
                images: imageUrls,
                badge:
                  p.badge ||
                  (p.isBestseller
                    ? "bestseller"
                    : p.isNewArrival
                      ? "new"
                      : p.discount
                        ? "sale"
                        : undefined),
                inStock: typeof p.inStock === "boolean" ? p.inStock : (p.stock ?? 1) > 0,
                description: p.description || p.shortDescription || fb?.description || "",
                ageRange: p.ageRange || p.ageGroup || fb?.ageRange || "All ages",
              };
            });
            setBestsellers(normalized);
          }
        }
      } catch {
        // Keep curated static fallback when API is unreachable
      }
    };

    fetchBestsellers();
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-cream border-y border-navy/5">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-2">
              Most Loved
            </p>
            <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight">
              Little Favourites
            </h2>
          </div>
          <Link
            href="/shop?sort=bestsellers"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:opacity-70 transition-opacity"
          >
            View all bestsellers <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} variant="default" />
          ))}
        </div>
      </div>
    </section>
  );
}
