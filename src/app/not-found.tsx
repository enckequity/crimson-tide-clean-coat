import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-off-white px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-crimson">
        404 — Page Not Found
      </p>
      <h1 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 text-lg text-warm-gray">
        But {BUSINESS.name} does. Head back to the homepage or give us a call.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-lg bg-crimson px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-crimson-dark"
        >
          Back to Homepage
        </Link>
        <a
          href={BUSINESS.phoneHref}
          className="rounded-lg border-2 border-crimson px-6 py-3 text-base font-semibold text-crimson transition-colors hover:bg-crimson hover:text-white"
        >
          Call {BUSINESS.phone}
        </a>
      </div>
    </div>
  );
}
