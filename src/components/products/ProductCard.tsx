"use client";

import * as React from "react";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import Link from "next/link";
import { useWishlist, useCart, useToast } from "@/hooks";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "featured";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const { toggleItem, isInWishlist } = useWishlist();
  const { addItem } = useCart();
  const { toast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    toast("Added to cart", `${product.name} has been added to your shopping bag.`, "success");
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product.id);
    toast(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      product.name,
      "info"
    );
  };

  const tagLabel =
    product.badge === "bestseller"
      ? "Bestseller"
      : product.badge === "new"
        ? "New"
        : product.discount
          ? `-${product.discount}%`
          : null;

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[4/5] rounded-xl bg-cream border border-navy/10 overflow-hidden mb-3.5">
        <Link href={`/product/${product.id}`} className="block absolute inset-0">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            priority={variant === "featured"}
          />
        </Link>

        {tagLabel && (
          <Badge variant="primary" className="absolute top-3 left-3 z-10">
            {tagLabel}
          </Badge>
        )}

        <button
          onClick={handleWishlist}
          className={cn(
            "absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 border flex items-center justify-center transition-colors cursor-pointer",
            isWishlisted
              ? "text-navy border-navy/30"
              : "text-text-muted border-navy/10 hover:text-navy hover:border-navy/30"
          )}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={14} strokeWidth={1.75} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-text-muted mb-1">
          <span className="truncate">{product.category}</span>
          <span className="shrink-0">
            {(product.rating ?? 5).toFixed(1)} ★ ({product.reviews ?? 0})
          </span>
        </div>

        <Link href={`/product/${product.id}`} className="mb-2">
          <h3 className="font-heading font-medium text-navy text-sm leading-snug line-clamp-2 group-hover:underline underline-offset-4">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-baseline gap-2 mb-3">
          <span className="font-heading font-semibold text-navy text-base">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-text-muted text-xs line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full py-2.5 rounded-lg border border-navy/15 bg-white text-navy text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-navy hover:text-white hover:border-navy transition-colors cursor-pointer"
        >
          <Plus size={13} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
