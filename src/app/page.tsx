import Header from "@/components/Header";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import ServiceAreas from "@/components/ServiceAreas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BUSINESS } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Header />
      <MobileStickyCTA />

      <main id="main-content">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <FAQ />
        <ServiceAreas />
        <Contact />
      </main>

      <Footer />

      {/* JSON-LD — LocalBusiness schema with ONLY verified data */}
      {/* Safe: all values are hardcoded string constants from lib/constants.ts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: BUSINESS.name,
            description:
              "Professional painting and pressure washing services for residential and commercial properties in Galax, VA and surrounding areas.",
            telephone: BUSINESS.phone,
            areaServed: {
              "@type": "City",
              name: BUSINESS.city,
              containedInPlace: {
                "@type": "State",
                name: "Virginia",
              },
            },
            serviceArea: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: 36.6612,
                longitude: -80.9237,
              },
              geoRadius: "40000",
            },
            knowsAbout: [
              "House Painting",
              "Pressure Washing",
              "Exterior Painting",
              "Interior Painting",
              "Deck Staining",
              "Surface Coating",
            ],
          }),
        }}
      />

      {/* FAQPage schema — all answers are real, from constants */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Do you offer free estimates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. We come to your property, look at the job, and give you a written quote — no charge, no obligation.",
                },
              },
              {
                "@type": "Question",
                name: "Do you handle both the cleaning and the painting?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "That's what sets us apart. We pressure wash and prep surfaces before painting or coating, so the finish bonds properly and lasts longer.",
                },
              },
              {
                "@type": "Question",
                name: "What areas do you serve?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We serve Galax, VA and the surrounding areas, including Carroll County, Hillsville, Wytheville, Independence, Woodlawn, Fancy Gap, and nearby communities in Southwest Virginia.",
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}
