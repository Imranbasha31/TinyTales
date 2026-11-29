"use client";

import * as React from "react";

export default function AnnouncementBar() {
  return (
    <div className="bg-navy text-white/90 border-b border-navy">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-2 text-center text-[11px] sm:text-xs font-medium tracking-wide">
        Complimentary shipping across India on orders above ₹999
      </div>
    </div>
  );
}
