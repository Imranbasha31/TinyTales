"use client";

import * as React from "react";
import { useToast } from "@/hooks";

export default function Newsletter() {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setStatus("error");
      toast("Please enter a valid email address.", undefined, "error");
      return;
    }
    setStatus("success");
    toast("Subscribed", "You're on the list for new arrivals and quiet seasonal notes.", "success");
    setEmail("");
  };

  return (
    <section className="py-16 lg:py-24 bg-background border-t border-navy/10">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
          Newsletter
        </p>
        <h2 className="text-heading font-semibold text-[1.75rem] lg:text-[2.25rem] leading-tight text-navy tracking-tight mb-3">
          Stay in the Little Loop
        </h2>
        <p className="text-text-body text-sm sm:text-base leading-relaxed mb-8">
          Quiet updates on new arrivals, seasonal edits, and curated stories.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            className="flex-1 px-4 py-3 rounded-lg text-sm text-navy bg-white border border-navy/15 placeholder:text-text-muted focus:border-navy outline-none transition-colors"
            aria-label="Email address"
          />
          <button
            type="submit"
            disabled={!isValid}
            className="px-6 py-3 rounded-lg bg-navy text-white font-medium text-sm hover:bg-navy-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
          >
            Subscribe
          </button>
        </form>

        {status === "error" && (
          <p className="mt-2.5 text-xs text-rose-600 font-medium">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  );
}
