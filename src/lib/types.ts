export interface SocialLink {
  platform: "github" | "linkedin" | "medium" | "email";
  url: string;
  label: string;
  icon: string;
}

export interface TechStackItem {
  name: string;
  category: "ml-ai" | "data" | "web" | "automation" | "other";
}

export interface ProjectFact {
  label: string;
  value?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
  external?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  problem: string;
  role: string;
  technologies: string[];
  results?: string[];
  facts?: ProjectFact[];
  thumbnail?: string;
  images?: string[];
  links: ProjectLink[];
  featured?: boolean;
  order: number;
  chip?: string;
}

export type ProjectCategory =
  | "bienesdar"
  | "data-science-ml"
  | "ai-research"
  | "data-analytics-bi";

export interface ProjectCategoryConfig {
  id: ProjectCategory;
  title: string;
  description: string;
  order: number;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  highlights: string[];
  projects?: Project[];
  order: number;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  current: boolean;
  description?: string;
  order: number;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface Publication {
  slug: string;
  title: string;
  excerpt: string;
  category: PublicationCategory;
  date: string;
  readTime: string;
  url: string;
  external?: boolean;
  featured?: boolean;
  order: number;
  thumbnail?: string;
}

export type PublicationCategory =
  | "ai"
  | "data-science"
  | "machine-learning"
  | "analytics"
  | "automation"
  | "digital-transformation";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  social: SocialLink[];
  navItems: NavItem[];
}

export interface HeroContent {
  name: string;
  headline: string;
  intro: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  socialLinks: SocialLink[];
}

export interface HighlightStat {
  value: string;
  label: string;
  description?: string;
}