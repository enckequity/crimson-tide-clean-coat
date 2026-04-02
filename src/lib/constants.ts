// All editable business content in one place.
// Every public-facing claim here is traceable to docs/verified-data.md.

export const BUSINESS = {
  name: "Crimson Tide Clean & Coat",
  tagline: "Clean It. Coat It. Done.",
  phone: "(336) 648-7996",
  phoneHref: "tel:+13366487996",
  email: "", // Ask client to provide
  address: "", // Ask client to provide
  city: "Galax",
  state: "VA",
  serviceArea: "Galax, VA & Surrounding Areas",
  serviceAreaLong:
    "Serving Galax, Carroll County, Hillsville, Wytheville, Independence, Woodlawn, Fancy Gap, and surrounding communities in Southwest Virginia.",
} as const;

export const SERVICES = [
  {
    id: "pressure-washing",
    title: "Pressure Washing",
    headline: "Strip Away Years of Buildup",
    description:
      "Professional pressure washing for homes, driveways, decks, patios, fences, and commercial properties. We remove dirt, mold, mildew, and grime — revealing the clean surface underneath.",
    items: [
      "House Washing",
      "Driveway & Sidewalk Cleaning",
      "Deck & Patio Cleaning",
      "Fence Cleaning",
      "Commercial Exterior Cleaning",
    ],
  },
  {
    id: "exterior-painting",
    title: "Exterior Painting",
    headline: "A Fresh Face for Your Property",
    description:
      "Full exterior painting for homes and businesses. Proper prep, quality materials, clean lines. We handle trim, siding, decks, fences, garages, and outbuildings.",
    items: [
      "Full Exterior House Painting",
      "Trim & Accent Painting",
      "Deck & Fence Staining",
      "Garage & Outbuilding Painting",
      "Commercial Exterior Painting",
    ],
  },
  {
    id: "interior-painting",
    title: "Interior Painting",
    headline: "Transform Any Room",
    description:
      "Interior painting done right — from single accent walls to whole-house makeovers. Clean edges, smooth finishes, and we leave your space spotless when we're done.",
    items: [
      "Full Room & Whole-House Painting",
      "Accent Walls",
      "Cabinet Painting",
      "Ceiling Painting",
      "Commercial Interior Painting",
    ],
  },
  {
    id: "coating-sealing",
    title: "Coating & Sealing",
    headline: "Protect What You've Invested In",
    description:
      "Deck sealing, concrete coating, and protective finishes that extend the life of your surfaces. We clean first, then seal — so the coating bonds right and lasts.",
    items: [
      "Deck Sealing & Waterproofing",
      "Concrete Sealing",
      "Protective Surface Coatings",
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Request Your Quote",
    description:
      "Call us or fill out the form. Tell us what you need — we'll set up a time to come take a look.",
  },
  {
    step: 2,
    title: "On-Site Estimate",
    description:
      "We come to your property, assess the work, and give you an honest, written quote. No surprises.",
  },
  {
    step: 3,
    title: "We Do the Work",
    description:
      "We show up on time, prep properly, do the job right, and clean up after ourselves.",
  },
  {
    step: 4,
    title: "You Enjoy the Results",
    description:
      "Walk around, check every detail. We're not done until you're satisfied with the finished product.",
  },
] as const;

export const FAQS = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We come to your property, look at the job, and give you a written quote — no charge, no obligation.",
  },
  {
    question: "Do you handle both the cleaning and the painting?",
    answer:
      "That's what sets us apart. We pressure wash and prep surfaces before painting or coating, so the finish bonds properly and lasts longer. Most painters skip this step.",
  },
  {
    question: "How long does a typical exterior paint job take?",
    answer:
      "It depends on the size and condition of the property. Most residential exteriors take a few days to a week, including prep and cleanup. We'll give you a clear timeline with your estimate.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Galax, VA and the surrounding areas, including Carroll County, Hillsville, Wytheville, Independence, Woodlawn, Fancy Gap, and nearby communities in Southwest Virginia.",
  },
  {
    question: "Can you pressure wash without painting?",
    answer:
      "Absolutely. Pressure washing is a standalone service. Many customers just need their house, driveway, or deck cleaned up — no painting required.",
  },
  {
    question: "What kind of paint and materials do you use?",
    answer:
      "We use professional-grade paints and coatings suited to each surface and condition. During your estimate, we'll recommend specific products and explain why they're the right fit for your project.",
  },
  {
    question: "Do I need to be home during the work?",
    answer:
      "For exterior work, you typically don't need to be home — just let us know how to access the property. For interior work, we'll coordinate access and scheduling with you.",
  },
] as const;

export const SERVICE_AREAS = [
  "Galax",
  "Hillsville",
  "Wytheville",
  "Independence",
  "Woodlawn",
  "Fancy Gap",
  "Fries",
  "Carroll County",
  "Grayson County",
  "Wythe County",
] as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Service Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
] as const;
