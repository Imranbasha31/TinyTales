"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const router = useRouter();
  const { items, removeItem, updateQuantity, itemCount, subtotal, clearCart } = useCart();

  const handleCheckout = () => {
    onOpenChange(false);
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[55] bg-navy/25 backdrop-blur-[2px]"
            onClick={() => onOpenChange(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-0 right-0 bottom-0 z-[60] w-full max-w-[400px] bg-white border-l border-navy/10 shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-navy/10">
              <h2 className="font-heading font-semibold text-navy text-base">
                Shopping Bag {itemCount > 0 && `(${itemCount})`}
              </h2>
              <button
                onClick={() => onOpenChange(false)}
                className="rounded-lg p-1.5 text-text-muted hover:text-navy hover:bg-cream transition-colors"
                aria-label="Close bag"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <div className="w-12 h-12 rounded-full bg-cream border border-navy/10 flex items-center justify-center mb-4">
                    <ShoppingBag size={20} strokeWidth={1.6} className="text-text-muted" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy text-base mb-1.5">
                    Your bag is empty
                  </h3>
                  <p className="text-text-muted text-sm max-w-[240px] mb-6">
                    Explore our curated collection for little ones.
                  </p>
                  <Button variant="primary" asChild>
                    <Link href="/shop" onClick={() => onOpenChange(false)}>
                      Browse Shop
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs text-text-muted">
                    <span>
                      {itemCount} item{itemCount > 1 ? "s" : ""}
                    </span>
                    <button
                      onClick={clearCart}
                      className="text-text-body hover:text-navy underline underline-offset-4 transition-colors"
                    >
                      Clear bag
                    </button>
                  </div>

                  <div className="divide-y divide-navy/10">
                    {items.map((item) => (
                      <CartItemRow
                        key={item.product.id}
                        item={item}
                        onRemove={() => removeItem(item.product.id)}
                        onQuantityChange={updateQuantity}
                        onNavigate={() => onOpenChange(false)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-navy/10 p-6 bg-cream/50 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-text-body">Subtotal</span>
                  <span className="font-heading font-semibold text-navy text-lg">
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout}
                >
                  Proceed to checkout <ArrowRight size={15} />
                </Button>
                <p className="text-[11px] text-text-muted text-center">
                  Free shipping on orders above ₹999
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

interface CartItemRowProps {
  item: { product: Product; quantity: number };
  onRemove: () => void;
  onQuantityChange: (id: string, q: number) => void;
  onNavigate: () => void;
}

function CartItemRow({ item, onRemove, onQuantityChange, onNavigate }: CartItemRowProps) {
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-4 first:pt-0">
      <div className="w-18 h-22 shrink-0 rounded-lg overflow-hidden border border-navy/10 bg-cream">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <Link
            href={`/product/${product.id}`}
            onClick={onNavigate}
            className="font-heading font-medium text-navy text-sm leading-snug line-clamp-2 hover:underline underline-offset-2"
          >
            {product.name}
          </Link>
          <button
            onClick={onRemove}
            className="text-text-muted hover:text-navy transition-colors p-0.5 shrink-0"
            aria-label="Remove item"
          >
            <X size={14} />
          </button>
        </div>
        <span className="text-text-muted text-xs block mt-0.5">{product.category}</span>
        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center border border-navy/15 rounded-md overflow-hidden">
            <button
              onClick={() => onQuantityChange(product.id, Math.max(1, quantity - 1))}
              className="w-7 h-7 flex items-center justify-center text-text-body hover:bg-cream transition-colors text-xs"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-7 text-center font-heading font-medium text-navy text-xs">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-text-body hover:bg-cream transition-colors text-xs"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <span className="font-heading font-semibold text-navy text-sm">
            ₹{(product.price * quantity).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
