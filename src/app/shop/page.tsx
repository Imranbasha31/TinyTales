import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ShopPageProps {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
}

export const metadata = {
  title: "Shop All – TinyTales",
  description: "Browse our full collection of curated kids & baby products.",
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedParams = await searchParams;
  const { category, sort, q } = resolvedParams;

  const activeCategory = categories.find((c) => c.slug === category);

  let filtered = products.filter((p) => {
    if (category) {
      const targetName = activeCategory?.name.toLowerCase() || category.toLowerCase();
      const catMatch =
        p.category.toLowerCase() === targetName ||
        p.category.toLowerCase().includes(category.toLowerCase());
      if (!catMatch) return false;
    }
    if (q) {
      const needle = q.toLowerCase();
      const hay = `${p.name} ${p.category} ${p.description}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });

  if (sort === "bestsellers") {
    filtered = filtered.filter((p) => p.badge === "bestseller");
  } else if (sort === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    filtered = [...filtered].reverse();
  }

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
            <span className="text-navy font-medium">
              {activeCategory?.name || "Shop"}
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-navy/10">
            <div>
              <h1 className="text-heading font-semibold text-3xl lg:text-4xl text-navy tracking-tight">
                {activeCategory?.name || (q ? `Search: "${q}"` : "Shop All")}
              </h1>
              <p className="text-text-muted text-sm mt-1.5">
                {filtered.length} product{filtered.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          {/* Mobile quick filters */}
          <div className="lg:hidden flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            <Link
              href="/shop"
              className={cn(
                "shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                !category
                  ? "bg-navy text-white border-navy"
                  : "border-navy/15 text-text-body hover:text-navy"
              )}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className={cn(
                  "shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                  category === cat.slug
                    ? "bg-navy text-white border-navy"
                    : "border-navy/15 text-text-body hover:text-navy"
                )}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Filters sidebar */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="space-y-8 sticky top-24">
                <div>
                  <h2 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-3.5">
                    Category
                  </h2>
                  <div className="space-y-1">
                    <Link
                      href="/shop"
                      className={cn(
                        "block px-3 py-2 rounded-lg text-sm transition-colors",
                        !category
                          ? "bg-cream text-navy font-medium"
                          : "text-text-body hover:bg-cream/60 hover:text-navy"
                      )}
                    >
                      All Products
                    </Link>
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/shop?category=${cat.slug}`}
                        className={cn(
                          "block px-3 py-2 rounded-lg text-sm transition-colors",
                          category === cat.slug
                            ? "bg-cream text-navy font-medium"
                            : "text-text-body hover:bg-cream/60 hover:text-navy"
                        )}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-navy/10">
                  <h2 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-3.5">
                    Sort by
                  </h2>
                  <div className="space-y-1">
                    {[
                      { label: "Featured", value: "" },
                      { label: "Price: Low to High", value: "price-low" },
                      { label: "Price: High to Low", value: "price-high" },
                      { label: "Newest", value: "newest" },
                      { label: "Bestsellers", value: "bestsellers" },
                    ].map((s) => {
                      const params = new URLSearchParams();
                      if (category) params.set("category", category);
                      if (q) params.set("q", q);
                      if (s.value) params.set("sort", s.value);
                      const isActive = (sort || "") === s.value;
                      return (
                        <Link
                          key={s.label}
                          href={`/shop${params.toString() ? `?${params.toString()}` : ""}`}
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

            {/* Products */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 lg:gap-7">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product as Product} />
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full text-center py-20 border border-dashed border-navy/15 rounded-xl">
                    <p className="text-text-body text-base mb-3">No products found.</p>
                    <Link
                      href="/shop"
                      className="text-sm font-medium text-navy underline underline-offset-4"
                    >
                      Clear filters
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
