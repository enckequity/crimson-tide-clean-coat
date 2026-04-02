import { Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-crimson-deeper pb-20 pt-16 text-white lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-extrabold tracking-tight">
                CRIMSON TIDE
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                Clean & Coat
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Professional painting and pressure washing for homes and
              businesses in {BUSINESS.city}, {BUSINESS.state} and surrounding
              areas.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-base font-bold text-white transition-colors hover:text-crimson-light"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Get a Quote
            </h3>
            <p className="mt-4 text-sm text-white/60">
              Ready to clean up or freshen up your property? Reach out for a
              free, no-obligation estimate.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-crimson-deeper transition-colors hover:bg-white/90"
              data-track="footer-cta"
            >
              Request a Quote
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          <p>
            &copy; {year} {BUSINESS.name}. {BUSINESS.serviceArea}.
          </p>
        </div>
      </div>
    </footer>
  );
}
