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
  { label: "About Us", href: "/about", section: "about" },
  { label: "Services", href: "/services", section: "services" },
  { label: "Our Expertise", href: "/#expertise", section: "expertise" },
  { label: "Our Approach", href: "/#approach", section: "approach" },
  { label: "Partners", href: "/partners", section: "partners" },
  { label: "Careers", href: "/careers", section: "careers" },
] as const;

export const branchDistrict = "Hanumangarh";

export type Branch = {
  name: string;
  headOffice?: boolean;
  /** Position on the branch map, in percent of its width and height. Roughly geographic, not to scale. */
  map: { x: number; y: number };
};

/** Branch locations, all in Hanumangarh district. Nohar is the head office. */
export const branches: Branch[] = [
  { name: "Nohar", headOffice: true, map: { x: 64, y: 54 } },
  { name: "Bhadra", map: { x: 86, y: 70 } },
  { name: "Rawatsar", map: { x: 38, y: 62 } },
  { name: "Hanumangarh", map: { x: 30, y: 15 } },
  { name: "Pilibanga", map: { x: 13, y: 36 } },
];
export const branchCount = branches.length;

export const leadership = [
  {
    name: "Sanjay Singh",
    role: "MD & CEO",
    bio: "The founder of the company, Sanjay brings 11 years of experience in banking and NBFCs, and the company draws fully on that experience.",
    photo: null,
  },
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

export type Member = {
  name: string;
  role: string;
  location?: string;
  photo?: string | null;
  bio?: string;
};

/** Leadership hierarchy shown on /about/leadership, top tier first. */
export const hierarchy: {
  title: string;
  /** Label for the level pills and pyramid. */
  short: string;
  roles: string[];
  icon: "crown" | "briefcase" | "network" | "users";
  members: Member[];
}[] = [
  {
    title: "Board & Executive Leadership",
    short: "Board & Executive",
    roles: ["Directors", "MD", "CEO"],
    icon: "crown",
    members: leadership,
  },
  {
    title: "Senior Management",
    short: "Senior Management",
    roles: ["National", "State", "Regional Heads"],
    icon: "briefcase",
    members: [],
  },
  {
    title: "Branch Leadership",
    short: "Branch Leadership",
    roles: ["Area Managers", "Branch Managers"],
    icon: "network",
    members: [
      { name: "Sanjay Datt Singh", role: "ASM", location: "Nohar", photo: "/team/sanjay-singh.jpg" },
    ],
  },
  {
    title: "Our People, Our Strength",
    short: "Our People",
    roles: ["Sales", "Operations", "Customer Support", "Field Team"],
    icon: "users",
    members: [
      { name: "Romika Chouhan", role: "CSM", location: "Nohar" },
      { name: "Shyam Sunder", role: "Product Head (DSA Vertical)", location: "Nohar" },
    ],
  },
];
