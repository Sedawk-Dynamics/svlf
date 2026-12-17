/** Homepage copy, adapted from svlf.in. No claims beyond what the source supports. */
export const expertise = [
  {
    icon: "doorstep",
    title: "Doorstep service",
    body: "We bring our service to where customers live and work, so getting support fits around their day.",
    image: "/images/doorstep.jpg",
    alt: "A lit front door at dusk",
  },
  {
    icon: "guidance",
    title: "Expert guidance",
    body: "We explain the options in plain language and help each customer choose what suits their needs.",
    image: "/images/discussion.jpg",
    alt: "Two people talking through a plan beside an open laptop",
  },
  {
    icon: "institutions",
    title: "Bank and NBFC connections",
    body: "We work between customers and multiple financial institutions, with one team to speak to throughout.",
    image: "/images/skyline.jpg",
    alt: "Dark office towers seen from street level",
  },
  {
    icon: "processing",
    title: "Simple processing",
    body: "We keep documentation to a minimum and requests moving, which saves customers time.",
    image: "/images/laptops.jpg",
    alt: "Colleagues working on laptops at a shared table",
  },
  {
    icon: "local",
    title: "Local presence",
    body: "Our branch teams across Hanumangarh and Alwar districts know the communities they serve.",
    image: "/images/hawa-mahal.jpg",
    alt: "Street life in front of the Hawa Mahal in Jaipur, Rajasthan",
  },
] as const;

/** Services page. SVL Finance arranges these through partner banks, NBFCs and insurers. */
export const loanProducts = [
  {
    icon: "home",
    title: "Home Loan",
    body: "Finance to buy, build or renovate a home, with help comparing offers from partner lenders.",
  },
  {
    icon: "personal",
    title: "Personal Loan",
    body: "Funds for planned or unexpected expenses, from family occasions to medical bills.",
  },
  {
    icon: "business",
    title: "Business Loan",
    body: "Working capital or funds to grow a small business, shop or enterprise.",
  },
  {
    icon: "vehicle",
    title: "Vehicle Loan",
    body: "Finance for a new or used car or commercial vehicle, for personal or business use.",
  },
  {
    icon: "twoWheeler",
    title: "Two-Wheeler Refinance",
    body: "Raise funds against a two-wheeler you already own, with simple paperwork.",
  },
  {
    icon: "threeWheeler",
    title: "Three-Wheeler Refinance",
    body: "Raise funds against an auto-rickshaw or other three-wheeler you already own.",
  },
  {
    icon: "education",
    title: "Education Loan",
    body: "Support for tuition and study costs in India or abroad.",
  },
] as const;

export const insuranceServices = [
  {
    icon: "health",
    title: "Health Insurance",
    body: "Cover for hospital and medical expenses for you and your family.",
  },
  {
    icon: "vehicleCover",
    title: "Vehicle Insurance",
    body: "Protection for cars, two-wheelers and commercial vehicles against damage and liability.",
  },
  {
    icon: "cattle",
    title: "Cattle Insurance",
    body: "Cover for livestock, protecting farmers against the loss of their animals.",
  },
  {
    icon: "life",
    title: "Life Insurance",
    body: "Financial security for your family's future if the unexpected happens.",
  },
] as const;

export const approach = [
  { title: "Listen", body: "We start with the customer: what they need, and what they want to achieve." },
  { title: "Match", body: "We look across multiple banks and NBFCs for the most suitable option." },
  { title: "Process", body: "We guide the paperwork and keep each step quick and transparent." },
  { title: "Stay", body: "We keep supporting customers, because we build relationships for the long term." },
] as const;

export const values = [
  { title: "Trust and transparency", body: "Every step is explained clearly, with nothing left to guesswork." },
  { title: "Customer first", body: "Each customer's needs decide what we recommend." },
  { title: "Integrity", body: "We act as a facilitator and are open about our role." },
  { title: "Quick service", body: "Minimal documentation and prompt processing respect people's time." },
  { title: "Long-term relations", body: "Consistent support continues well after the first conversation." },
] as const;
