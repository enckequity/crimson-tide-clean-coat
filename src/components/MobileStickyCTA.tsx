"use client";

import { Phone, FileText } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-sm lg:hidden">
      <div className="grid grid-cols-2 divide-x divide-gray-200">
        <a
          href={BUSINESS.phoneHref}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-charcoal transition-colors active:bg-light-gray"
          data-track="sticky-call"
        >
          <Phone className="h-4 w-4 text-crimson" />
          Call Now
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 bg-crimson py-3.5 text-sm font-semibold text-white transition-colors active:bg-crimson-dark"
          data-track="sticky-quote"
        >
          <FileText className="h-4 w-4" />
          Free Quote
        </a>
      </div>
    </div>
  );
}
