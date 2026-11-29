"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { categories as fallbackCategories } from "@/data/categories";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export default function CategorySection() {
  const [categories, setCategories] = React.useState<Category[]>(fallbackCategories);

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const normalized: Category[] = data.map((c: any) => {
              const fb = fallbackCategories.find((f) => f.slug === c.slug || f.name === c.name);
              return {
                id: c.id || c.slug || String(c._id),
                name: c.name,
                slug: c.slug,
                description: c.description || fb?.description || "",
                image:
                  typeof c.image === "string"
                    ? c.image
                    : c.image?.url || fb?.image || "/placeholder.svg",
                productCount:
                  typeof c.productCount === "number"
                    ? c.productCount
                    : fb?.productCount ?? 0,
              };
            });
            setCategories(normalized);
          }
        }
      } catch {
        // Keep curated static fallback when API is unreachable
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-2">
              Categories
            </p>
            <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight">
              Explore Little Worlds
            </h2>
          </div>
          <p className="text-text-body text-sm lg:text-base max-w-sm">
            Everything your little one needs, thoughtfully organized by stage and play.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop/${cat.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-xl bg-cream border border-navy/10 aspect-[4/5] mb-3.5">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  priority={cat.id === "toys" || cat.id === "baby-clothing"}
                />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-heading font-medium text-navy text-sm lg:text-base group-hover:underline underline-offset-4">
                  {cat.name}
                </h3>
                <span className="text-xs text-text-muted shrink-0">
                  {cat.productCount}
                </span>
              </div>
              <p className="mt-1 text-xs text-text-muted line-clamp-1">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
