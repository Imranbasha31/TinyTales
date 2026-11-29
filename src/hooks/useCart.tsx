"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import type { Product, CartItem } from "@/types";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variant?: { name: string; attributes: Record<string, string> }) => Promise<void>;
  removeItem: (productId: string, variantAttributes?: Record<string, string>) => Promise<void>;
  updateQuantity: (productId: string, quantity: number, variantAttributes?: Record<string, string>) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
  subtotal: number;
  isLoading: boolean;
  syncCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (session?.user) {
      fetchCart();
    } else {
      loadLocalCart();
    }
  }, [session]);

  const loadLocalCart = () => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tinytales-cart");
        if (stored) {
          setItems(JSON.parse(stored));
        }
      } catch {
        setItems([]);
      }
    }
    setIsLoading(false);
  };

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      }
    } catch {
      loadLocalCart();
    } finally {
      setIsLoading(false);
    }
  };

  const saveLocalCart = (newItems: CartItem[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("tinytales-cart", JSON.stringify(newItems));
    }
  };

  const syncCart = async () => {
    if (session?.user) {
      try {
        await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }),
        });
      } catch (error) {
        console.error("Failed to sync cart:", error);
      }
    }
  };

  const addItem = async (product: Product, quantity = 1, variant?: { name: string; attributes: Record<string, string> }) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          JSON.stringify(item.variant?.attributes) === JSON.stringify(variant?.attributes)
      );

      let newItems: CartItem[];
      if (existingIndex >= 0) {
        newItems = prev.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...prev, { product, quantity, variant }];
      }

      if (!session?.user) {
        saveLocalCart(newItems);
      }
      return newItems;
    });
  };

  const removeItem = async (productId: string, variantAttributes?: Record<string, string>) => {
    setItems((prev) => {
      const newItems = prev.filter(
        (item) =>
          !(item.product.id === productId && JSON.stringify(item.variant?.attributes) === JSON.stringify(variantAttributes))
      );

      if (!session?.user) {
        saveLocalCart(newItems);
      }
      return newItems;
    });
  };

  const updateQuantity = async (productId: string, quantity: number, variantAttributes?: Record<string, string>) => {
    setItems((prev) => {
      let newItems: CartItem[];
      if (quantity <= 0) {
        newItems = prev.filter(
          (item) =>
            !(item.product.id === productId && JSON.stringify(item.variant?.attributes) === JSON.stringify(variantAttributes))
        );
      } else {
        newItems = prev.map((item) =>
          item.product.id === productId && JSON.stringify(item.variant?.attributes) === JSON.stringify(variantAttributes)
            ? { ...item, quantity }
            : item
        );
      }

      if (!session?.user) {
        saveLocalCart(newItems);
      }
      return newItems;
    });
  };

  const clearCart = async () => {
    setItems([]);
    if (!session?.user) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("tinytales-cart");
      }
    } else {
      try {
        await fetch("/api/cart", { method: "DELETE" });
      } catch (error) {
        console.error("Failed to clear cart:", error);
      }
    }
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        isLoading,
        syncCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}