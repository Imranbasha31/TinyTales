"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, Star, Heart, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { useWishlist, useCart, useToast } from "@/hooks";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

interface ProductDetailProps {
  product: Product;
}

function ProductDetail({ product }: ProductDetailProps) {
  const { toggleItem, isInWishlist } = useWishlist();
  const { addItem } = useCart();
  const { toast } = useToast();
  const isWishlisted = isInWishlist(product.id);
  const [quantity, setQuantity] = React.useState(1);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  const images = product.images?.length ? product.images : [product.image];
  const currentImage = images[activeImageIndex] || product.image;

  return (
    <div className="bg-background">
      <div className="border-b border-navy/10">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-3.5">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-text-muted text-xs font-medium hover:text-navy transition-colors"
          >
            <ChevronLeft size={14} /> Back to shop
          </Link>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl bg-cream overflow-hidden border border-navy/10">
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIndex(i)}
                    className={cn(
                      "relative aspect-[4/5] rounded-lg overflow-hidden border transition-colors cursor-pointer bg-cream",
                      i === activeImageIndex
                        ? "border-navy"
                        : "border-navy/10 hover:border-navy/40"
                    )}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="15vw"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-[11px] font-heading font-semibold text-text-muted uppercase tracking-[0.14em]">
                {product.category}
              </span>
              {product.badge && (
                <Badge variant="soft">
                  {product.badge === "bestseller"
                    ? "Bestseller"
                    : product.badge === "new"
                      ? "New"
                      : "Sale"}
                </Badge>
              )}
            </div>

            <h1 className="text-heading font-semibold text-[1.875rem] lg:text-[2.5rem] leading-[1.12] text-navy tracking-tight mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={14}
                    fill={n <= Math.round(product.rating) ? "currentColor" : "none"}
                    className={
                      n <= Math.round(product.rating) ? "text-navy" : "text-navy/15"
                    }
                  />
                ))}
              </div>
              <span className="text-navy text-sm font-medium">{product.rating}</span>
              <span className="text-text-muted text-xs">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 pb-6 mb-6 border-b border-navy/10">
              <span className="text-heading font-semibold text-2xl text-navy">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-text-muted text-base line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.discount && (
                <Badge variant="soft">Save {product.discount}%</Badge>
              )}
            </div>

            <div className="space-y-5 mb-8">
              {product.ageRange && (
                <div>
                  <h2 className="font-heading font-semibold text-navy text-xs uppercase tracking-wider mb-1.5">
                    Age Range
                  </h2>
                  <p className="text-text-body text-sm">{product.ageRange}</p>
                </div>
              )}
              <div>
                <h2 className="font-heading font-semibold text-navy text-xs uppercase tracking-wider mb-1.5">
                  Description
                </h2>
                <p className="text-text-body text-sm sm:text-base leading-relaxed max-w-[500px]">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex items-center border border-navy/15 rounded-lg overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 flex items-center justify-center text-text-body hover:bg-cream transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center font-heading font-medium text-navy text-sm">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-12 flex items-center justify-center text-text-body hover:bg-cream transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addItem(product, quantity);
                  toast(
                    "Added to cart",
                    `${product.name} × ${quantity} added to your bag.`,
                    "success"
                  );
                }}
                className="flex-1 h-12 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy-hover transition-colors cursor-pointer"
              >
                Add to Cart
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                toggleItem(product.id);
                toast(
                  isWishlisted ? "Removed from wishlist" : "Added to wishlist",
                  product.name,
                  "info"
                );
              }}
              className="w-full h-11 rounded-lg border border-navy/15 flex items-center justify-center gap-2 text-xs font-medium text-text-body hover:text-navy hover:bg-cream transition-colors cursor-pointer"
            >
              <Heart size={15} fill={isWishlisted ? "currentColor" : "none"} />
              {isWishlisted ? "Saved in wishlist" : "Add to wishlist"}
            </button>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts(product).length > 0 && (
          <div className="mt-16 lg:mt-24 border-t border-navy/10 pt-12 lg:pt-16">
            <h2 className="text-heading font-semibold text-xl lg:text-2xl text-navy tracking-tight mb-8">
              You may also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
              {relatedProducts(product).map((p) => (
                <ProductCard key={p.id} product={p as Product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function relatedProducts(current: Product) {
  return products
    .filter((p) => p.id !== current.id && p.category === current.category)
    .slice(0, 4);
}

export { ProductDetail };
