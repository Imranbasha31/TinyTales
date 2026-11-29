import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}

export const metadata = {
  title: "Collection – TinyTales",
};

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const { slug } = resolvedParams;
  const { sort } = resolvedSearchParams;

  const category = categories.find((c) => c.slug === slug);

  let filtered = products.filter((p) => {
    if (slug === "books") {
      return p.category === "Storybooks" || p.category === "Learning & Education";
    }
    if (slug === "clothing") {
      return p.category === "Kids' Fashion" || p.category === "Baby Clothing";
    }
    if (slug === "sale") {
      return Boolean(p.discount) || p.badge === "sale";
    }
    if (category) {
      return p.category.toLowerCase() === category.name.toLowerCase();
    }
    return p.category.toLowerCase().includes(slug.toLowerCase());
  });

  if (sort === "price-low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "price-high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "newest") filtered = [...filtered].reverse();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
          <nav className="flex items-center gap-2 text-text-muted text-xs mb-6">
            <Link href="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-navy transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-navy font-medium capitalize">
              {category?.name || slug.replace(/-/g, " ")}
            </span>
          </nav>

          <div className="pb-8 mb-10 border-b border-navy/10">
            <h1 className="text-heading font-semibold text-3xl lg:text-4xl text-navy tracking-tight capitalize">
              {category?.name || slug.replace(/-/g, " ")}
            </h1>
            {category?.description && (
              <p className="text-text-body text-sm sm:text-base mt-2 max-w-xl">
                {category.description}
              </p>
            )}
            <p className="text-text-muted text-xs mt-2">
              {filtered.length} product{filtered.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="space-y-8 sticky top-24">
                <div>
                  <h2 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-3.5">
                    Sort by
                  </h2>
                  <div className="space-y-1">
                    {[
                      { label: "Featured", value: "" },
                      { label: "Price: Low to High", value: "price-low" },
                      { label: "Price: High to Low", value: "price-high" },
                      { label: "Newest", value: "newest" },
                    ].map((s) => {
                      const paramsObj = new URLSearchParams();
                      if (s.value) paramsObj.set("sort", s.value);
                      const isActive = (sort || "") === s.value;
                      return (
                        <Link
                          key={s.label}
                          href={`/shop/${slug}${paramsObj.toString() ? `?${paramsObj.toString()}` : ""}`}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                            isActive
                              ? "bg-cream text-navy font-medium"
                              : "text-text-body hover:bg-cream/60 hover:text-navy"
                          )}
                        >
                          <span>{s.label}</span>
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-navy" />}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 lg:gap-7">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product as Product} />
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full text-center py-20 border border-dashed border-navy/15 rounded-xl">
                    <p className="text-text-body text-base mb-3">No products found in this collection.</p>
                    <Link
                      href="/shop"
                      className="text-sm font-medium text-navy underline underline-offset-4"
                    >
                      Browse all products
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
