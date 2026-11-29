export type ProjectCategory = "residential" | "commercial";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  location: string;
  description: string;
  image: string;
  alt: string;
}

export const STUDIO_INFO = {
  name: "MIMAR & Co.",
  tagline: "The Art of Space",
  subhead: "Modern · Functional · Refined",
  phoneDisplay: "+91 99727 06087",
  phoneHref: "tel:+919972706087",
  whatsappNumber: "919972706087",
  email: "info.mimarandco@gmail.com",
  city: "Bengaluru",
  experience: "9+ Years of Expertise",
} as const;

export const STUDIO_STATS = [
  { value: "9+ Yrs", label: "Architecture-driven expertise" },
  { value: "360°", label: "Concept to turnkey handover" },
  { value: "3+ / Wk", label: "Supervised site visits" },
  { value: "5 Days", label: "Line-itemed BOQ & proposal" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "bespoke-villa",
    title: "Bespoke Villa Residence",
    category: "residential",
    tag: "Residential · Turnkey Villa",
    location: "Indiranagar, Bengaluru",
    description:
      "Custom millwork, natural stone surfaces, and warm architectural lighting.",
    image: `${BASE_PATH}/images/resident.jpg`,
    alt: "Bespoke Villa Residence designed by Mimar & Co. in Bengaluru",
  },
  {
    id: "master-suite",
    title: "Minimalist Master Suite",
    category: "residential",
    tag: "Residential · 3BHK / 4BHK",
    location: "HSR Layout, Bengaluru",
    description:
      "Acoustic paneling, concealed storage, and refined neutral textures.",
    image: `${BASE_PATH}/images/bedroom.jpg`,
    alt: "Minimalist Master Suite interior by Mimar & Co.",
  },
  {
    id: "whitefield-studio",
    title: "Whitefield Co-Working Studio",
    category: "commercial",
    tag: "Commercial · Whitefield",
    location: "Whitefield, Bengaluru",
    description:
      "High-ergonomics collaborative zones built for brand identity and focus.",
    image: `${BASE_PATH}/images/commercial.jpg`,
    alt: "Co-Working Space in Whitefield designed by Mimar & Co.",
  },
  {
    id: "urban-loft",
    title: "Urban Loft Transformation",
    category: "residential",
    tag: "Renovation · Indiranagar",
    location: "Indiranagar, Bengaluru",
    description:
      "Structural reconfiguration with modular kitchen and open living flow.",
    image: `${BASE_PATH}/images/loft.jpg`,
    alt: "Urban Loft Renovation in Bengaluru by Mimar & Co.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01 · Within 48 Hours",
    title: "Site Visit & Brief",
    description:
      "We measure, photograph, and deliver a written observation brief before leaving.",
  },
  {
    step: "02 · Within 5 Days",
    title: "Detailed BOQ",
    description:
      "Line-itemed scope proposal and multiple design concepts with written sign-off.",
  },
  {
    step: "03 · 3+ Visits / Week",
    title: "Supervised Execution",
    description:
      "Formal vendor procurement, weekly site supervision, and final walkthrough.",
  },
] as const;

export const PROJECT_TYPES = [
  "Full Home / Villa Interior",
  "3BHK / 4BHK Apartment",
  "Modular Kitchen & Wardrobes",
  "Commercial / Office Space",
  "Home Renovation",
] as const;

export const BENGALURU_LOCALITIES = [
  "Indiranagar",
  "HSR Layout",
  "Whitefield",
  "Koramangala",
  "Sadashivanagar / Central",
  "Other Bengaluru Area",
] as const;
