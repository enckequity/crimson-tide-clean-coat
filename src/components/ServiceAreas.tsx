import { MapPin } from "lucide-react";
import { BUSINESS, SERVICE_AREAS } from "@/lib/constants";

export default function ServiceAreas() {
  return (
    <section
      id="areas"
      className="bg-cream py-16 sm:py-24"
      aria-labelledby="areas-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="areas-heading"
            className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-charcoal"
          >
            Serving {BUSINESS.city}, {BUSINESS.state} & Surrounding Areas
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-warm-gray">
            {BUSINESS.serviceAreaLong}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {SERVICE_AREAS.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-1.5 rounded-full border border-crimson/20 bg-white px-4 py-2 text-sm font-medium text-charcoal"
            >
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              {area}
            </span>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-warm-gray">
          Not sure if we cover your area? Give us a call at{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold text-crimson hover:underline"
          >
            {BUSINESS.phone}
          </a>{" "}
          — if you&apos;re nearby, we&apos;ll make it work.
        </p>
      </div>
    </section>
  );
}
