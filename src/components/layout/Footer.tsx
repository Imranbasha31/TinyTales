"use client";

import * as React from "react";
import Link from "next/link";
import { LOGO_SYMBOL } from "@/components/layout/Navbar";

const SHOP_LINKS = [
  { name: "All Products", href: "/shop" },
  { name: "Toys & Games", href: "/shop/toys" },
  { name: "Clothing", href: "/shop/clothing" },
  { name: "Storybooks", href: "/shop/storybooks" },
  { name: "Baby Essentials", href: "/shop/baby-essentials" },
];

const CARE_LINKS = [
  { name: "Contact", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "Shipping", href: "/shipping" },
  { name: "Returns", href: "/returns" },
];

const ABOUT_LINKS = [
  { name: "Our Story", href: "/about" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-navy/10">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-12 lg:mb-16">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2 text-navy mb-4">
              {LOGO_SYMBOL}
              <span className="font-heading font-semibold tracking-tight text-base">
                TinyTales
              </span>
            </Link>
            <p className="text-text-body text-sm leading-relaxed max-w-xs">
              Thoughtfully curated toys, organic clothing, and storybooks designed
              for calm, joyful childhoods.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-4">
                Shop
              </h3>
              <ul className="space-y-2.5">
                {SHOP_LINKS.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-text-body text-sm hover:text-navy transition-colors"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-4">
                Customer Care
              </h3>
              <ul className="space-y-2.5">
                {CARE_LINKS.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-text-body text-sm hover:text-navy transition-colors"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-navy text-xs uppercase tracking-[0.12em] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5">
                {ABOUT_LINKS.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-text-body text-sm hover:text-navy transition-colors"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-navy/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>hello@tinytales.in</span>
            <span>Mumbai, India</span>
            <span>+91 22 0000 0000</span>
          </div>
          <p>© {new Date().getFullYear()} TinyTales. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
