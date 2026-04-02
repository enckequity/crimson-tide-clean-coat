// Event tracking helper — safe no-op until analytics is connected.
// All key CTAs use data-track attributes for easy instrumentation.

export function trackEvent(name: string, properties?: Record<string, string>) {
  if (typeof window === "undefined") return;

  // Replace with your analytics provider when ready.
  // Example: window.gtag?.("event", name, properties);
  // Example: window.plausible?.(name, { props: properties });
  void name;
  void properties;
}
