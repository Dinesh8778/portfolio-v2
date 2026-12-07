export interface Profile {
  name: string;
  shortName: string;
  monogram: string;
  roleLabel: string;
  title: string;
  headline: string;
  heroSummary: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  shortLocation: string;
  coordinates: string;
  zipCode: string;
  dateOfBirth: string;
  website: string;
  github: string;
  linkedin: string;
  instagram: string;
}

export interface Education {
  college: string;
  degree: string;
  field: string;
  graduation: string;
  gpa: string | null;
}

export interface About {
  lead: string;
  bio: string;
  quote: string;
  focus: string;
  interests: string[];
  highlights: string[];
}

export interface Experience {
  id: string;
  indexLabel: string;
  company: string;
  jobTitle: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  achievement: string;
  verified?: boolean;
  link?: string;
}

export interface Skill {
  name: string;
  icon?: string;
  customIconSrc?: string;
  invertOnDark?: boolean;
  learning?: boolean;
}

export interface Skills {
  languages: Skill[];
  frontend: Skill[];
  backend: Skill[];
  tools: Skill[];
}

export interface Project {
  id: string;
  indexLabel: string;
  categoryLabel: string;
  tagLine: string;
  name: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  github: string;
  liveDemo?: string;
  features: string[];
  featured: boolean;
  status: "completed" | "in-development";
  previewType?: "personal-archive" | "budget-tracker" | "finintel-ai" | "academiq";
  previewMeta?: {
    moduleLabel: string;
    architectureTitle: string;
    architectureSubtitle: string;
    footerLeft: string;
    footerRight: string;
  };
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface PortfolioData {
  profile: Profile;
  education: Education;
  about: About;
  experience: Experience[];
  certifications: Certification[];
  skills: Skills;
  projects: Project[];
  socialLinks: SocialLink[];
}
