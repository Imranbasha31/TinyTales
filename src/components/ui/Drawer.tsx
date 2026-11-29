"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  side?: "left" | "right";
  width?: string;
}

export function Drawer({
  open,
  onOpenChange,
  children,
  side = "right",
  width = "w-full max-w-[400px]",
}: DrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[50] bg-navy/25 backdrop-blur-[2px]"
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            initial={{ x: side === "right" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "right" ? "100%" : "-100%" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={cn(
              "fixed top-0 bottom-0 z-[60] bg-white border-navy/10 shadow-xl flex flex-col",
              side === "right" ? "right-0 border-l" : "left-0 border-r",
              width
            )}
          >
            <div className="flex items-center justify-end px-6 py-4 border-b border-navy/10">
              <button
                onClick={() => onOpenChange(false)}
                className="rounded-lg p-1.5 text-text-muted hover:text-navy hover:bg-cream transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
