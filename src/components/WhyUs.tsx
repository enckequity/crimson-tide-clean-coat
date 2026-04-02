import { Sparkles, Clock, ShieldCheck, ThumbsUp } from "lucide-react";

const REASONS = [
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Clean First, Then Coat",
    description:
      "We don't paint over grime. Every surface gets pressure washed and prepped before a brush or roller touches it. That's how finishes last.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Straight Talk, Clear Timelines",
    description:
      "You'll get an honest written quote and a clear schedule. No bait-and-switch pricing. No ghosting after the first day.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "One Crew, Start to Finish",
    description:
      "No hand-offs between random subcontractors. The team that starts your project is the team that finishes it.",
  },
  {
    icon: <ThumbsUp className="h-6 w-6" />,
    title: "We Clean Up After Ourselves",
    description:
      "When we leave, your property looks better — not just where we worked, but everywhere we touched. No paint splatters on your walkway.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="bg-cream py-16 sm:py-24"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="why-heading"
            className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-charcoal"
          >
            Why Homeowners Call Us Back
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-warm-gray">
            Hiring a contractor shouldn&apos;t feel like a gamble. Here&apos;s
            how we keep it simple.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div key={reason.title} className="text-center">
              <div className="mx-auto mb-4 inline-flex rounded-full bg-crimson p-4 text-white">
                {reason.icon}
              </div>
              <h3 className="text-lg font-bold text-charcoal">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
