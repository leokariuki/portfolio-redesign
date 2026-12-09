import { Publication } from "@/lib/types";

export const publications: Publication[] = [
  // Empty state initially - user will add articles later
  // Example structure for when articles are added:
  /*
  {
    slug: "understanding-rag-systems",
    title: "Understanding RAG Systems: Beyond the Hype",
    excerpt: "Retrieval-Augmented Generation is everywhere, but few implementations get it right. Here's what actually matters when building production RAG systems.",
    category: "ai",
    date: "2024-01-15",
    readTime: "8 min read",
    url: "https://medium.com/@leokariuki/understanding-rag-systems",
    external: true,
    featured: true,
    order: 1,
  },
  {
    slug: "predictive-analytics-in-healthcare",
    title: "Predictive Analytics in Healthcare: From Data to Decisions",
    excerpt: "How end-to-end analysis of electronic health records can reduce readmissions and improve resource allocation.",
    category: "data-science",
    date: "2024-02-20",
    readTime: "10 min read",
    url: "https://medium.com/@leokariuki/predictive-analytics-healthcare",
    external: true,
    order: 2,
  },
  {
    slug: "ai-automation-workflows",
    title: "AI-Assisted Automation: Making Workflows That Work",
    excerpt: "Lessons from building a social media automation pipeline that publishes to four platforms from a single spreadsheet.",
    category: "automation",
    date: "2024-03-10",
    readTime: "7 min read",
    url: "https://medium.com/@leokariuki/ai-automation-workflows",
    external: true,
    order: 3,
  },
  */
];

export const publicationCategories = [
  { id: "ai", label: "Artificial Intelligence", color: "mint" },
  { id: "data-science", label: "Data Science", color: "mint" },
  { id: "machine-learning", label: "Machine Learning", color: "mint" },
  { id: "analytics", label: "Data Analytics", color: "mint" },
  { id: "automation", label: "AI Automation", color: "mint" },
  { id: "digital-transformation", label: "Digital Transformation", color: "mint" },
] as const;

export function getPublications(): Publication[] {
  return publications.sort((a, b) => b.order - a.order); // Newest first
}

export function getFeaturedPublications(): Publication[] {
  return publications.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getPublicationsByCategory(category: Publication["category"]): Publication[] {
  return publications
    .filter((p) => p.category === category)
    .sort((a, b) => b.order - a.order);
}