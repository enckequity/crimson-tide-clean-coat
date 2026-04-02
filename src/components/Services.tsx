import { Droplets, PaintBucket, Home, Shield } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  "pressure-washing": <Droplets className="h-7 w-7" />,
  "exterior-painting": <PaintBucket className="h-7 w-7" />,
  "interior-painting": <Home className="h-7 w-7" />,
  "coating-sealing": <Shield className="h-7 w-7" />,
};

export default function Services() {
  return (
    <section
      id="services"
      className="bg-white py-16 sm:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="services-heading"
            className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-charcoal"
          >
            What We Do
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-warm-gray">
            Full-service cleaning, painting, and coating — residential and
            commercial.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group rounded-xl border border-gray-100 bg-off-white p-6 transition-all hover:border-crimson/20 hover:shadow-md sm:p-8"
            >
              <div className="mb-4 inline-flex rounded-lg bg-crimson/10 p-3 text-crimson">
                {ICONS[service.id]}
              </div>
              <h3 className="text-xl font-bold text-charcoal">
                {service.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-crimson">
                {service.headline}
              </p>
              <p className="mt-3 text-warm-gray leading-relaxed">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-crimson px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-crimson-dark"
            data-track="services-cta"
          >
            Get a Quote for Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
