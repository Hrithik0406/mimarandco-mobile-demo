export type ProjectCategory = "residential" | "commercial";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  tag: string;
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
  instagramUrl: "https://www.instagram.com/mimarandco?igsh=MWp2MXJvaTBnZjEweQ==",
  city: "Bengaluru",
  experience: "10+ Years · Est. 2013",
} as const;

export const STUDIO_STATS = [
  { value: "10+ Yrs", label: "Interior & turnkey expertise" },
  { value: "Est. 2013", label: "Bengaluru architecture studio" },
  { value: "360°", label: "Concept to turnkey handover" },
  { value: "Direct", label: "Dedicated designer & PM" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "sample-villa",
    title: "Sample: Residential Villa",
    category: "residential",
    tag: "Sample Layout · Turnkey Villa",
    description:
      "Placeholder layout for custom millwork, natural stone surfaces, and warm architectural lighting.",
    image: `${BASE_PATH}/images/resident.jpg`,
    alt: "Sample residential villa interior layout",
  },
  {
    id: "sample-suite",
    title: "Sample: Minimalist Suite",
    category: "residential",
    tag: "Sample Layout · 3BHK / 4BHK",
    description:
      "Placeholder layout for acoustic paneling, concealed storage, and refined neutral textures.",
    image: `${BASE_PATH}/images/bedroom.jpg`,
    alt: "Sample minimalist bedroom suite layout",
  },
  {
    id: "sample-commercial",
    title: "Sample: Commercial Studio",
    category: "commercial",
    tag: "Sample Layout · Workspace",
    description:
      "Placeholder layout for ergonomic collaborative zones built around brand identity.",
    image: `${BASE_PATH}/images/commercial.jpg`,
    alt: "Sample commercial workspace layout",
  },
  {
    id: "sample-loft",
    title: "Sample: Urban Renovation",
    category: "residential",
    tag: "Sample Layout · Renovation",
    description:
      "Placeholder layout for structural reconfiguration, modular kitchen, and open living flow.",
    image: `${BASE_PATH}/images/loft.jpg`,
    alt: "Sample urban renovation layout",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01 · Site Assessment",
    title: "Site Visit & Brief",
    description:
      "On-site measurement, photography, and a structured design brief tailored to your space.",
  },
  {
    step: "02 · Concept & BOQ",
    title: "Detailed Proposal",
    description:
      "Line-itemed scope proposal and multiple design directions reviewed for your sign-off.",
  },
  {
    step: "03 · Turnkey Delivery",
    title: "Supervised Execution",
    description:
      "Vetted vendor procurement, supervised site progress, and final walkthrough handover.",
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
