import { Education, ResearchInterest, TechStackItem } from "@/lib/types";

export const education: Education[] = [
  {
    id: "msc-data-science",
    degree: "MSc Data Science",
    institution: "University of East London (UEL)",
    period: "2023 — Present",
    current: true,
    description: "Advanced analytics, machine learning and AI research. Complementing practical AI research interests and professional work.",
    order: 1,
  },
  {
    id: "data-science-training",
    degree: "Data Science Training",
    institution: "Moringa School / Flatiron Partnership",
    period: "2022",
    current: false,
    description: "Intensive data science program covering Python, statistics, machine learning, and practical project work.",
    order: 2,
  },
  {
    id: "bcom",
    degree: "Bachelor of Commerce",
    institution: "KCA University",
    period: "2018 — 2021",
    current: false,
    description: "Business foundation with focus on analytical methods and quantitative analysis.",
    order: 3,
  },
];

export const researchInterests: ResearchInterest[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence and Applied Machine Learning",
    description: "Exploring practical applications of AI and ML techniques to real-world problems across domains.",
    order: 1,
  },
  {
    id: "predictive-analytics",
    title: "Predictive Analytics",
    description: "Developing models that forecast outcomes and enable proactive decision-making.",
    order: 2,
  },
  {
    id: "ai-evaluation",
    title: "AI Model Evaluation and Performance",
    description: "Building rigorous evaluation frameworks for AI systems — measuring reliability, bias, and real-world effectiveness.",
    order: 3,
  },
  {
    id: "ai-automation",
    title: "AI-Assisted Automation",
    description: "Designing workflows where AI augments human capabilities rather than replacing them.",
    order: 4,
  },
  {
    id: "data-driven-decisions",
    title: "Data-Driven Decision-Making",
    description: "Translating complex data into actionable insights for stakeholders at all levels.",
    order: 5,
  },
  {
    id: "responsible-ai",
    title: "Responsible and Reliable AI Systems",
    description: "Ensuring AI systems are trustworthy, transparent, and aligned with human values.",
    order: 6,
  },
];

export const techStack: TechStackItem[] = [
  // ML/AI
  { name: "Python", category: "ml-ai" },
  { name: "pandas", category: "ml-ai" },
  { name: "scikit-learn", category: "ml-ai" },
  { name: "XGBoost", category: "ml-ai" },
  { name: "LLMs / RAG", category: "ml-ai" },
  { name: "Vector Search", category: "ml-ai" },

  // Data
  { name: "SQL", category: "data" },
  { name: "PostgreSQL", category: "data" },
  { name: "Tableau", category: "data" },

  // Web
  { name: "TypeScript", category: "web" },
  { name: "Next.js", category: "web" },
  { name: "React", category: "web" },
  { name: "PDF Generation", category: "web" },

  // Automation
  { name: "PHP", category: "automation" },
  { name: "WordPress", category: "automation" },
  { name: "Make.com", category: "automation" },
  { name: "REST APIs", category: "automation" },
  { name: "Google Sheets API", category: "automation" },
];