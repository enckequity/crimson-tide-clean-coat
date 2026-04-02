import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-charcoal pt-20 sm:pt-24"
      aria-labelledby="hero-heading"
    >
      {/* Crimson accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-crimson" />

      {/* Subtle diagonal pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 40px, #fff 40px, #fff 41px)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          {/* Location tag */}
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
            <span className="h-2 w-2 rounded-full bg-crimson" />
            {BUSINESS.serviceArea}
          </p>

          {/* H1 — one per page */}
          <h1
            id="hero-heading"
            className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-white"
          >
            Your Property Deserves
            <br />
            <span className="text-crimson-light">a Clean Start</span>
          </h1>

          <p className="mt-6 max-w-xl text-[clamp(1rem,2.5vw,1.25rem)] leading-relaxed text-white/80">
            Professional pressure washing and painting for homes and businesses
            in {BUSINESS.city}, {BUSINESS.state}. We clean the surface, prep it
            right, then coat it to last.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-crimson px-7 py-4 text-base font-bold text-white transition-all hover:bg-crimson-dark hover:shadow-lg"
              data-track="hero-cta-quote"
            >
              Get Your Free Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-7 py-4 text-base font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10"
              data-track="hero-cta-call"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
          </div>

          {/* Micro-proof — only verified facts */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6">
            <span className="text-sm font-medium text-white/60">
              Residential & Commercial
            </span>
            <span className="text-white/30">|</span>
            <span className="text-sm font-medium text-white/60">
              Painting + Pressure Washing
            </span>
            <span className="text-white/30">|</span>
            <span className="text-sm font-medium text-white/60">
              Free On-Site Estimates
            </span>
          </div>
        </div>
      </div>

      {/* Bottom crimson gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-crimson to-transparent" />
    </section>
  );
}
