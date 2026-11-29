"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative w-full bg-background overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-baby-pink/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[400px] bg-sky-blue/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="px-6 lg:px-12 pt-20 pb-24 lg:pt-32 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-pink border border-baby-pink/50 text-baby-pink text-xs font-heading font-semibold uppercase tracking-wider mb-6"
            >
              <Sparkles size={14} /> New Collection
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-heading font-bold text-[3rem] lg:text-[4.25rem] leading-[1.05] text-navy tracking-tight mb-6 text-balance"
            >
              Little Adventures<span className="text-baby-pink"> Begin Here.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-lg lg:text-xl leading-relaxed text-text-body max-w-[480px] mb-10"
            >
              Discover thoughtfully selected toys, adorable outfits, beautiful
              books and everyday essentials for your little ones.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/shop"
                className="flex-1 sm:flex-none"
              >
                <Button variant="primary" size="lg" className="w-full">
                  Explore Collections <Star size={18} className="ml-2" />
                </Button>
              </Link>
              <Link href="/shop?sort=bestsellers">
                <Button variant="outline" size="lg" className="w-full">
                  Shop Bestsellers
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right: image */}
          <div className="relative z-10 h-[520px] lg:h-[640px] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring", damping: 20, stiffness: 300 }}
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-powder-blue/60 rounded-[3rem] blur-2xl pointer-events-none" />
              <div className="relative rounded-[3rem] overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=1200&q=80&auto=format&fit=crop"
                  alt="Children playing with toys in a bright room"
                  width={1200}
                  height={900}
                  priority
                  className="object-cover w-full h-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  x: [0, 8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-6 -bottom-6 w-24 h-24 bg-white rounded-full shadow-lg border border-white/60 flex items-center justify-center"
              >
                <Star size={20} className="text-baby-pink" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}