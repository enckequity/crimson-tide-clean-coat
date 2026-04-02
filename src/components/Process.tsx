import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section
      id="process"
      className="bg-white py-16 sm:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="process-heading"
            className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-charcoal"
          >
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-warm-gray">
            From first call to finished job — here&apos;s what to expect.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Connector line — desktop only */}
          <div className="absolute top-12 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] hidden h-0.5 bg-gradient-to-r from-crimson via-crimson/50 to-crimson lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-crimson text-lg font-bold text-white shadow-md">
                  {step.step}
                </div>
                <h3 className="mt-4 text-lg font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-crimson px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-crimson-dark"
            data-track="process-cta"
          >
            Start with Step 1 — It&apos;s Free
          </a>
        </div>
      </div>
    </section>
  );
}
