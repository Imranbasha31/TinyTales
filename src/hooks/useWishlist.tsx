"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface WishlistContextType {
  productIds: string[];
  products: Array<{ id: string; name: string; price: number; image: string }>;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (productId: string) => Promise<void>;
  isLoading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [productIds, setProductIds] = useState<string[]>([]);
  const [products, setProducts] = useState<Array<{ id: string; name: string; price: number; image: string }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (session?.user) {
      fetchWishlist();
    } else {
      loadLocalWishlist();
    }
  }, [session]);

  const loadLocalWishlist = () => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tinytales-wishlist");
        if (stored) {
          const ids = JSON.parse(stored);
          setProductIds(ids);
        }
      } catch {
        setProductIds([]);
      }
    }
    setIsLoading(false);
  };

  const fetchWishlist = async () => {
    try {
      const res = await fetch("/api/wishlist");
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products || []);
        setProductIds(data.products?.map((p: any) => p.id) || []);
      }
    } catch {
      loadLocalWishlist();
    } finally {
      setIsLoading(false);
    }
  };

  const saveLocalWishlist = (newIds: string[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("tinytales-wishlist", JSON.stringify(newIds));
    }
  };

  const addItem = async (productId: string) => {
    setProductIds((prev) => {
      if (prev.includes(productId)) return prev;
      const newIds = [...prev, productId];
      if (!session?.user) {
        saveLocalWishlist(newIds);
      }
      return newIds;
    });
  };

  const removeItem = async (productId: string) => {
    setProductIds((prev) => {
      const newIds = prev.filter((id) => id !== productId);
      if (!session?.user) {
        saveLocalWishlist(newIds);
      }
      return newIds;
    });
  };

  const isInWishlist = (productId: string) => productIds.includes(productId);

  const toggleItem = async (productId: string) => {
    if (isInWishlist(productId)) {
      await removeItem(productId);
    } else {
      await addItem(productId);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        productIds,
        products,
        addItem,
        removeItem,
        isInWishlist,
        toggleItem,
        isLoading,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}