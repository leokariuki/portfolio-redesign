import { Project, ProjectCategoryConfig } from "@/lib/types";

export const projectCategories: ProjectCategoryConfig[] = [
  {
    id: "bienesdar",
    title: "BIENESDAR - DIGITAL PROJECTS & AUTOMATION",
    description: "Digital solutions, automation, project implementation and practical organisational impact for a nonprofit in Spain.",
    order: 1,
  },
  {
    id: "data-science-ml",
    title: "DATA SCIENCE & MACHINE LEARNING",
    description: "Predictive modelling, classification, NLP and regression projects demonstrating end-to-end machine learning workflows.",
    order: 2,
  },
  {
    id: "ai-research",
    title: "AI RESEARCH & APPLICATIONS",
    description: "Applied AI research including RAG systems, policy assistants and intelligent applications.",
    order: 3,
  },
  {
    id: "data-analytics-bi",
    title: "DATA ANALYTICS & BUSINESS INTELLIGENCE",
    description: "SQL, Tableau, statistical analysis and data visualisation projects for organisational decision-making.",
    order: 4,
  },
];

export const projects: Project[] = [
  // CATEGORY 1: BIENESDAR
  {
    slug: "compartircoche",
    title: "CompartirCoche",
    category: "bienesdar",
    shortDescription: "A carpooling service for villages in rural Spain, where the nearest bus can be hours away.",
    problem: "Rural communities in Spain lack reliable public transport. People in villages of 400+ need a way to reach cities for work, healthcare and daily needs. Existing solutions only match start and end points, missing passengers along the route.",
    role: "Full-stack development, platform architecture, routing algorithm implementation, WordPress integration",
    technologies: ["PHP", "WordPress", "REST API", "OSRM Routing", "MariaDB", "Vanilla JS"],
    results: [
      "8,789 municipalities mapped across Spain",
      "Routes cached for performance - not re-fetched on every search",
      "Free by default - no platform fees unless driver chooses to share fuel costs",
      "Matches along the whole route, not just start/end - passenger in Venturada finds driver going Aranda de Duero to Madrid passing 501m from their door",
    ],
    facts: [
      { label: "Municipalities mapped", value: "8,789" },
      { label: "Architecture", value: "Route caching" },
      { label: "Cost model", value: "Free by default" },
    ],
    thumbnail: "/images/projects/compartircoche-thumb.jpg",
    images: [
      "/images/projects/compartircoche-interface.jpg",
      "/images/projects/compartircoche-map.jpg",
    ],
    links: [
      { label: "Visit Live Site →", url: "https://www.bienesdar.org/compartircoche/", primary: true, external: true },
      { label: "Code →", url: "https://github.com/leokariuki/compartircoche", external: true },
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "sis-platform",
    title: "SIS Platform - Questionnaire & Reporting",
    category: "bienesdar",
    shortDescription: "A long assessment that doesn't feel like one - and a personal report at the end of it.",
    problem: "Leysin American School Summer Experience needed a 28-question competency assessment that doesn't overwhelm students, with automated scoring and personalised PDF reports for each student plus cohort analytics for advisers.",
    role: "Full-stack development, PDF generation pipeline, dashboard architecture, schema-driven questionnaire engine",
    technologies: ["TypeScript", "Next.js", "React", "PDF Generation (@react-pdf/renderer)", "Zod", "React Hook Form"],
    results: [
      "One question per screen UX - reduces cognitive load",
      "Seven competencies scored automatically from responses",
      "Personalised PDF report generated per student",
      "Adviser dashboard with cohort-wide analytics in one view",
      "Schema-driven - new questionnaires deploy without code changes",
    ],
    facts: [
      { label: "Questions", value: "28" },
      { label: "Competencies", value: "7" },
      { label: "Report format", value: "PDF" },
    ],
    thumbnail: "/images/projects/sis-platform-thumb.jpg",
    images: [
      "/images/projects/sis-questionnaire.jpg",
      "/images/projects/sis-report.jpg",
      "/images/projects/sis-dashboard.jpg",
    ],
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/sis-questionnaire-platform", external: true },
    ],
    featured: true,
    order: 2,
  },
  {
    slug: "social-media-automation",
    title: "Social Media Publisher Automation",
    category: "bienesdar",
    shortDescription: "A spreadsheet goes in. Four social networks get posted to. Nobody touches it.",
    problem: "The BienesDar team spent hours each week manually publishing content across LinkedIn, Facebook, Instagram and Bluesky. They needed a workflow that used their existing Google Sheets content calendar.",
    role: "Workflow architecture, Make.com scenario design, REST API integrations, OAuth setup, AI image generation pipeline",
    technologies: ["Make.com", "Google Sheets API", "REST APIs", "OAuth 2.0", "AI Image Generation"],
    results: [
      "Spreadsheet-based content management - team uses familiar tool",
      "Automated daily publishing to 4 platforms (LinkedIn, Facebook, Instagram, Bluesky)",
      "AI-assisted visual content generation for each post",
      "Status, live URLs and timestamps written back to sheet automatically",
      "Hours of manual posting removed every week",
      "Improved consistency and efficiency of social media operations",
    ],
    facts: [
      { label: "Platforms", value: "4" },
      { label: "Schedule", value: "Daily at 07:00" },
      { label: "Content source", value: "Google Sheets" },
    ],
    thumbnail: "/images/projects/social-automation-thumb.jpg",
    images: [
      "/images/projects/social-publishing-overview.png",
      "/images/projects/social-publishing-routing.png",
    ],
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/BienesDar-Social-Media-Publisher", external: true },
    ],
    featured: true,
    order: 3,
  },

  // CATEGORY 2: DATA SCIENCE & MACHINE LEARNING
  {
    slug: "healthcare-utilization",
    title: "Healthcare Utilization Analysis",
    category: "data-science-ml",
    shortDescription: "Which patients come back to hospital, and what actually predicts it.",
    problem: "Hospitals need to understand readmission drivers to allocate limited staff and beds where they change outcomes. Electronic health records contain the signals but require end-to-end analysis.",
    role: "End-to-end analysis across Python, SQL and Tableau: data extraction, cleaning, modelling, visualisation",
    technologies: ["Python", "PostgreSQL", "Tableau", "pandas", "scikit-learn"],
    results: [
      "Patient mix analysis: age distribution, condition prevalence",
      "Top conditions identified: Hypertension, Type 2 Diabetes, Heart Failure, COPD, Kidney Disease, Asthma",
      "Readmission drivers quantified: length of stay, age, and number of comorbidities",
      "Actionable insights for resource allocation",
    ],
    facts: [
      { label: "Data source", value: "Synthetic EHR cohort" },
      { label: "Key predictors", value: "Stay length, Age, Comorbidities" },
      { label: "Tools", value: "Python, SQL, Tableau" },
    ],
    thumbnail: "/images/projects/healthcare-thumb.jpg",
    images: [
      "/images/projects/healthcare-dashboard.jpg",
      "/images/projects/healthcare-readmission.jpg",
    ],
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/Healthcare-Utilization-Project", external: true },
    ],
    featured: true,
    order: 4,
  },
  {
    slug: "credit-worthiness",
    title: "Credit Worthiness Classifier",
    category: "data-science-ml",
    shortDescription: "Flags which small-business loan applications are likely to be approved, so lenders spend time on borderline cases.",
    problem: "Lenders manually review all loan applications. A classifier can triage obvious approve/reject cases, focusing human attention on borderline decisions.",
    role: "Binary classification modelling, feature engineering, model comparison",
    technologies: ["Python", "scikit-learn", "pandas", "Classification"],
    results: [
      "Triage system for loan applications",
      "Reduces manual review workload",
      "Focuses human expertise on borderline cases",
    ],
    facts: [
      { label: "Task", value: "Binary classification" },
      { label: "Domain", value: "Small business lending" },
    ],
    thumbnail: "/images/projects/credit-thumb.jpg",
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/Credit_Worthiness_of_Small_Businesses", external: true },
    ],
    order: 5,
  },
  {
    slug: "airline-sentiment",
    title: "Airline Sentiment Analysis",
    category: "data-science-ml",
    shortDescription: "Reads what passengers post about US airlines and sorts it positive, negative or neutral at ~86% accuracy.",
    problem: "Airlines receive massive volumes of social media feedback. Automated sentiment analysis surfaces which operational failures drive negative sentiment.",
    role: "NLP pipeline, sentiment classification, topic extraction",
    technologies: ["Python", "NLP", "scikit-learn", "Text Classification"],
    results: [
      "~86% accuracy on 3-class sentiment (positive/negative/neutral)",
      "Operational failure topics extracted from negative posts",
      "Actionable insights for airline operations teams",
    ],
    facts: [
      { label: "Accuracy", value: "~86%" },
      { label: "Classes", value: "3 (pos/neg/neutral)" },
      { label: "Domain", value: "US Airlines" },
    ],
    thumbnail: "/images/projects/airline-thumb.jpg",
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/airline-sentiment-analysis", external: true },
    ],
    order: 6,
  },
  {
    slug: "chicago-crashes",
    title: "Chicago Car Crashes - XGBoost",
    category: "data-science-ml",
    shortDescription: "Compares logistic regression, random forest and XGBoost to predict primary crash cause.",
    problem: "Road safety teams need to target interventions. Predicting crash causes from incident data enables proactive safety measures.",
    role: "Model comparison, hyperparameter tuning, feature importance analysis",
    technologies: ["Python", "XGBoost", "scikit-learn", "Random Forest", "Logistic Regression"],
    results: [
      "XGBoost outperforms logistic regression and random forest",
      "Feature importance reveals key crash predictors",
      "Actionable targeting for road safety teams",
    ],
    facts: [
      { label: "Best model", value: "XGBoost" },
      { label: "Comparison", value: "3 algorithms" },
      { label: "Domain", value: "Road safety" },
    ],
    thumbnail: "/images/projects/chicago-thumb.jpg",
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/Chicago-Car-Crashes", external: true },
    ],
    order: 7,
  },
  {
    slug: "king-county-housing",
    title: "King County House Prices",
    category: "data-science-ml",
    shortDescription: "Predicts home sale prices at R² ≈ 0.74, and shows which features move the price.",
    problem: "Home sellers need to understand which features actually impact sale price vs. which don't, to make cost-effective improvements.",
    role: "Regression modelling, feature importance, practical interpretation for sellers",
    technologies: ["Python", "Regression", "scikit-learn", "pandas"],
    results: [
      "R² ≈ 0.74 on test set",
      "Feature importance ranking for seller decision-making",
      "Identifies high-impact vs. low-impact improvements",
    ],
    facts: [
      { label: "R²", value: "≈ 0.74" },
      { label: "Task", value: "Regression" },
      { label: "Use case", value: "Seller decision support" },
    ],
    thumbnail: "/images/projects/king-county-thumb.jpg",
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/King_County_House-Sales_Model", external: true },
    ],
    order: 8,
  },

  // CATEGORY 3: AI RESEARCH & APPLICATIONS
  {
    slug: "cbk-policy-assistant",
    title: "CBK Policy Assistant",
    category: "ai-research",
    shortDescription: "Ask the Central Bank of Kenya a question in plain English - get an answer that shows its sources.",
    problem: "Monetary policy lives in hundreds of pages of official PDFs that almost nobody reads. Stakeholders need accessible answers with verifiable citations.",
    role: "RAG system design, vector search implementation, citation pipeline, refusal logic for hallucination prevention",
    technologies: ["Python", "LLMs", "RAG", "Vector Search", "Streamlit"],
    results: [
      "Plain English questions answered with exact source citations",
      "Retrieval-augmented generation built to refuse rather than invent",
      "Covers MPC Statements, Monetary Policy Reports, and other CBK publications",
      "Deployed as interactive Streamlit application",
    ],
    facts: [
      { label: "Approach", value: "RAG with citations" },
      { label: "Guardrails", value: "Refusal over hallucination" },
      { label: "Sources", value: "CBK official PDFs" },
    ],
    thumbnail: "/images/projects/cbk-policy-thumb.jpg",
    images: [
      "/images/projects/cbk-policy-interface.jpg",
    ],
    links: [
      { label: "Try Demo →", url: "https://cbkpolicyrag.streamlit.app/", primary: true, external: true },
      { label: "Code →", url: "https://github.com/leokariuki/cbk-policy-rag", external: true },
    ],
    featured: true,
    order: 9,
  },

  // CATEGORY 4: DATA ANALYTICS & BUSINESS INTELLIGENCE
  {
    slug: "ev-insights",
    title: "EV Insights Dashboard",
    category: "data-analytics-bi",
    shortDescription: "Who is actually winning the switch to electric cars?",
    problem: "EV adoption data is fragmented. Stakeholders need a clear view of BEV vs PHEV share, leading manufacturers, and range trends.",
    role: "SQL analysis of EV registration data, Tableau dashboard design for non-analyst users",
    technologies: ["SQL", "PostgreSQL", "Tableau"],
    results: [
      "Battery-electric vs plug-in hybrid share (78% vs 22%)",
      "Leading manufacturers ranked by volume (Tesla, Nissan, Chevrolet, Ford, BMW)",
      "Median range improvement: +41% over analysis period",
      "Interactive dashboard steerable by non-analysts",
    ],
    facts: [
      { label: "BEV share", value: "78%" },
      { label: "PHEV share", value: "22%" },
      { label: "Range improvement", value: "+41%" },
    ],
    thumbnail: "/images/projects/ev-thumb.jpg",
    images: [
      "/images/projects/ev-dashboard.jpg",
    ],
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/ev-insights", external: true },
    ],
    featured: true,
    order: 10,
  },
  {
    slug: "cue-quality-audit",
    title: "CUE Quality Audit Analytics",
    category: "data-analytics-bi",
    shortDescription: "67% reduction in reporting turnaround time through data workflow improvements.",
    problem: "University quality audit reporting took ~6 weeks. The Quality Audit Department needed faster, evidence-based reporting for institutional decision-making.",
    role: "SQL-based data extraction and transformation, Tableau dashboard development, AI-assisted workflow automation for audit response processing",
    technologies: ["SQL", "Tableau", "PostgreSQL", "Data Quality", "Workflow Automation"],
    results: [
      "Reporting turnaround: 6 weeks → 2 weeks (67% reduction)",
      "Executive KPI dashboards for leadership",
      "Data quality assurance pipelines",
      "AI-assisted audit response processing workflow",
      "Evidence-based decision making support",
    ],
    facts: [
      { label: "Turnaround reduction", value: "67%" },
      { label: "Before", value: "~6 weeks" },
      { label: "After", value: "~2 weeks" },
    ],
    thumbnail: "/images/projects/cue-thumb.jpg",
    links: [
      { label: "Code →", url: "https://github.com/leokariuki/cue-quality-audit", external: true },
    ],
    order: 11,
  },
];

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return projects
    .filter((p) => p.category === category)
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}