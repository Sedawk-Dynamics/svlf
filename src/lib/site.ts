/**
 * Single source of truth for company facts.
 * Everything here comes from svlf.in or the SVL Finance intake PDF.
 */
export const site = {
  name: "SVL Finance",
  legalName: "Shri Vaibhav Laxmi Corporation Pvt. Ltd.",
  tagline: "Your Trusted Companion",
  url: "https://svlf.in",
  description:
    "SVL Finance connects individuals, farmers and small businesses in Rajasthan with banks and NBFCs, with expert guidance and doorstep service.",
  phone: "+91 97720 85237",
  phoneHref: "tel:+919772085237",
  whatsapp: "919772085237",
  email: "info@svlf.in",
  hours: "Monday to Saturday, 9:00 AM – 6:30 PM",
  address: [
    "1st Floor, Near Canara Bank,",
    "In Front of School No. 2,",
    "Nohar, Hanumangarh,",
    "Rajasthan – 335523, India.",
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/svl-financee/" },
    { label: "Instagram", href: "https://www.instagram.com/svl_finance/" },
    { label: "Facebook", href: "https://www.facebook.com/svlfinancee/" },
    { label: "X", href: "https://x.com/svl_finance" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/", section: "home" },
  { label: "About Us", href: "/#about", section: "about" },
  { label: "Services", href: "/services", section: "services" },
  { label: "Our Expertise", href: "/#expertise", section: "expertise" },
  { label: "Our Approach", href: "/#approach", section: "approach" },
  { label: "Insights", href: "/#insights", section: "insights" },
  { label: "Careers", href: "/careers", section: "careers" },
] as const;

/** Branch locations as listed on svlf.in/branches */
export const branches = [
  { district: "Hanumangarh", places: ["Nohar", "Rawatsar", "Pallu", "Bhadra", "Hanumangarh"] },
  {
    district: "Alwar",
    places: [
      "Alwar", "Thanagazi", "Pratapgarh", "Rajgarh", "Tahla", "Govindgarh", "Laxmangarh",
      "Nogav", "Reni", "Ramgarh", "Kadhumar", "Malakhera", "Kherli", "Bahror", "Bansur",
      "Nimrana", "Khairthal", "Tatarpur", "Tijara", "Bhiwadi",
    ],
  },
];
export const branchCount = branches.reduce((n, b) => n + b.places.length, 0);

export const leadership = [
  {
    name: "Satywan",
    role: "Founder & Director",
    bio: "Brings five years of experience in the financial services industry.",
    photo: "/team/satywan.jpg",
  },
  {
    name: "Rupendra Singh",
    role: "Chief Technical Officer",
    bio: "Runs technical operations and keeps the company's digital processes moving smoothly.",
    photo: "/team/rupendra-singh.jpg",
  },
  {
    name: "Paras Jain",
    role: "Chief Financial Officer",
    bio: "Manages financial operations and planning, supporting stability and long-term growth.",
    photo: null,
  },
];

type Member = { name: string; role: string; location?: string; photo?: string | null };

/** Leadership hierarchy shown on /about/leadership, top tier first. */
export const hierarchy: {
  title: string;
  roles: string[];
  icon: "crown" | "briefcase" | "network" | "users";
  members: Member[];
}[] = [
  {
    title: "Board & Executive Leadership",
    roles: ["Directors", "MD", "CEO"],
    icon: "crown",
    members: leadership.map(({ name, role, photo }) => ({ name, role, photo })),
  },
  {
    title: "Senior Management",
    roles: ["National", "State", "Regional Heads"],
    icon: "briefcase",
    members: [],
  },
  {
    title: "Branch Leadership",
    roles: ["Area Managers", "Branch Managers"],
    icon: "network",
    members: [
      { name: "Sanjay Datt Singh", role: "ASM", location: "Nohar", photo: "/team/sanjay-singh.jpg" },
    ],
  },
  {
    title: "Our People, Our Strength",
    roles: ["Sales", "Operations", "Customer Support", "Field Team"],
    icon: "users",
    members: [
      { name: "Romika Chouhan", role: "CSM", location: "Nohar" },
      { name: "Shyam Sunder", role: "Product Head (DSA Vertical)", location: "Nohar" },
    ],
  },
];

/**
 * PLACEHOLDERS. svlf.in has no published articles yet.
 * Replace with CMS entries; set `href` and drop `placeholder` once live.
 */
export const insights = [
  {
    title: "Questions to ask before any financial commitment",
    summary: "A short checklist for comparing options with a clear head.",
    topic: "Guidance",
    image: "/images/angular.jpg",
    alt: "Angular white building with a glass roofline",
  },
  {
    title: "How banks and NBFCs differ, and why it matters",
    summary: "What each type of institution does, in everyday language.",
    topic: "Explainer",
    image: "/images/corner.jpg",
    alt: "Corner of a modern brick building against a deep blue sky",
  },
  {
    title: "Getting your documents ready the first time",
    summary: "How good preparation keeps a request moving.",
    topic: "Preparation",
    image: "/images/lounge.jpg",
    alt: "Bright office lounge with white chairs and a reading lamp",
  },
  {
    title: "Keeping your financial information safe",
    summary: "Simple habits for sharing personal details with care.",
    topic: "Security",
    image: "/images/boardroom.jpg",
    alt: "Empty boardroom with a long table and tall windows",
  },
];
