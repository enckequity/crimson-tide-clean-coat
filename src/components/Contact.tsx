import { Phone, Clock, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-charcoal py-16 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — info */}
          <div className="text-white">
            <h2
              id="contact-heading"
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight"
            >
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Tell us what you need. We&apos;ll come out, take a look, and give
              you an honest quote — free, no strings attached.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-crimson">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/60">
                    Call or Text
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-xl font-bold text-white transition-colors hover:text-crimson-light"
                    data-track="contact-phone"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-crimson">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/60">
                    Service Area
                  </p>
                  <p className="font-semibold text-white">
                    {BUSINESS.serviceArea}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-crimson">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/60">
                    Free Estimates
                  </p>
                  <p className="font-semibold text-white">
                    On-site quotes at no charge
                  </p>
                </div>
              </div>
            </div>

            {/* Reassurance */}
            <div className="mt-10 rounded-lg border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-medium text-white/50 uppercase tracking-wider">
                What to expect
              </p>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-crimson" />
                  We&apos;ll respond within one business day
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-crimson" />
                  On-site estimate scheduled at your convenience
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-crimson" />
                  Written quote with clear scope — no surprises
                </li>
              </ul>
            </div>
          </div>

          {/* Right — form */}
          <div className="rounded-xl bg-white p-6 shadow-xl sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-charcoal">
              Request a Free Quote
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
