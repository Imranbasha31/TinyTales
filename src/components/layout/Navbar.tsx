"use client";

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Shop All", href: "/shop" },
  { name: "Toys", href: "/shop/toys" },
  { name: "Clothing", href: "/shop/clothing" },
  { name: "Books", href: "/shop/books" },
  { name: "Essentials", href: "/shop/baby-essentials" },
  { name: "Gifts", href: "/shop/gifts" },
];

const DROPDOWN_MENU: Record<string, { items: { name: string; href: string }[] }> = {
  Toys: {
    items: [
      { name: "All Toys & Games", href: "/shop/toys" },
      { name: "Building Blocks", href: "/shop/toys?type=blocks" },
      { name: "Plush Toys", href: "/shop/toys?type=plush" },
      { name: "Puzzles", href: "/shop/toys?type=puzzles" },
    ],
  },
  Clothing: {
    items: [
      { name: "All Clothing", href: "/shop/clothing" },
      { name: "Baby Outfits", href: "/shop/baby-clothing" },
      { name: "Casual Wear", href: "/shop/clothing?type=casual" },
      { name: "Dresses & Sets", href: "/shop/clothing?type=dresses" },
    ],
  },
  Books: {
    items: [
      { name: "Storybooks", href: "/shop/storybooks" },
      { name: "Learning & Education", href: "/shop/learning" },
      { name: "Arts & Crafts", href: "/shop/arts-crafts" },
    ],
  },
};

export const LOGO_SYMBOL = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
  </svg>
);

export default function Navbar() {
  const router = useRouter();
  const { itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (searchOpen || isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, isOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-[50] bg-white/95 backdrop-blur-sm border-b border-navy/10"
      >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-navy z-10"
            onClick={() => setIsOpen(false)}
          >
            {LOGO_SYMBOL}
            <span className="font-heading font-semibold tracking-tight text-base">
              TinyTales
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const dropdown = DROPDOWN_MENU[link.name];
              const isHovered = hovered === link.name;
              return (
                <div
                  key={link.name}
                  className="relative py-5"
                  onMouseEnter={() => setHovered(link.name)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "inline-flex items-center gap-1 text-[13px] font-medium transition-colors",
                      isHovered ? "text-navy" : "text-text-body hover:text-navy"
                    )}
                    onClick={() => setHovered(null)}
                  >
                    <span>{link.name}</span>
                    {dropdown && (
                      <ChevronDown
                        size={12}
                        className={cn(
                          "text-text-muted transition-transform duration-150",
                          isHovered ? "rotate-180 text-navy" : ""
                        )}
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {dropdown && isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.14 }}
                        className="absolute left-0 top-full w-52 rounded-xl bg-white border border-navy/10 shadow-md py-2 z-50"
                      >
                        {dropdown.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-2 text-[13px] text-text-body hover:text-navy hover:bg-cream transition-colors"
                            onClick={() => setHovered(null)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
              aria-label="Search"
            >
              <Search size={18} strokeWidth={1.75} />
            </button>
            <Link
              href="/account"
              className="hidden sm:inline-flex rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
              aria-label="Account"
            >
              <User size={18} strokeWidth={1.75} />
            </Link>
            <button
              className="relative rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
              aria-label="Shopping Bag"
              onClick={() => setCartDrawerOpen(true)}
            >
              <ShoppingBag size={18} strokeWidth={1.75} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-navy text-[10px] font-semibold text-white">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen((p) => !p)}
              className="lg:hidden rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[55] bg-white flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-navy/10">
              <span className="font-heading font-semibold text-navy text-base">
                Menu
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6 divide-y divide-navy/10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-4 text-navy text-base font-medium hover:text-text-body transition-colors"
                >
                  <span>{link.name}</span>
                  <ArrowRight size={16} className="text-text-muted" />
                </Link>
              ))}
              <Link
                href="/account"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between py-4 text-navy text-base font-medium hover:text-text-body transition-colors"
              >
                <span>Account</span>
                <User size={16} className="text-text-muted" />
              </Link>
            </div>
            <div className="p-6 border-t border-navy/10">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setSearchOpen(true);
                }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-navy/15 text-navy text-sm font-medium hover:bg-cream transition-colors"
              >
                <Search size={16} />
                Search catalog
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[60] bg-white"
          >
            <div className="max-w-3xl mx-auto px-6">
              <div className="flex items-center justify-between h-16 border-b border-navy/10">
                <span className="font-heading font-semibold text-navy text-sm uppercase tracking-wider">
                  Search
                </span>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="rounded-lg p-2 text-text-body hover:text-navy hover:bg-cream transition-colors"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSearchSubmit} className="py-6 border-b border-navy/10">
                <div className="relative flex items-center">
                  <Search size={18} className="text-text-muted shrink-0 mr-3" />
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search toys, clothes, books..."
                    className="w-full py-2 text-lg text-navy bg-transparent border-none outline-none placeholder:text-text-muted"
                  />
                  {searchQuery && (
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy-hover transition-colors"
                    >
                      Search
                    </button>
                  )}
                </div>
              </form>
              <div className="py-6">
                <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-text-muted mb-4">
                  Popular categories
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { name: "Toys & Games", href: "/shop/toys" },
                    { name: "Kids' Clothing", href: "/shop/clothing" },
                    { name: "Storybooks", href: "/shop/storybooks" },
                    { name: "Baby Essentials", href: "/shop/baby-essentials" },
                    { name: "Gifts", href: "/shop/gifts" },
                  ].map((c) => (
                    <Link
                      key={c.name}
                      href={c.href}
                      onClick={() => setSearchOpen(false)}
                      className="px-4 py-2 rounded-lg text-navy text-sm font-medium border border-navy/15 hover:bg-cream transition-colors"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer open={cartDrawerOpen} onOpenChange={setCartDrawerOpen} />
    </>
  );
}
