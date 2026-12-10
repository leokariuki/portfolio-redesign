import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectsByCategory, projectCategories, projects } from "@/content/data/projects";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProjectDetail } from "@/components/work/ProjectDetail";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const params = projects.map((project) => ({
    category: project.category,
    slug: project.slug,
  }));
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: project.thumbnail ? [project.thumbnail] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { category, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.category !== category) {
    notFound();
  }

  const categoryConfig = projectCategories.find((c) => c.id === category);
  const relatedProjects = getProjectsByCategory(category)
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <MainLayout>
      <ProjectDetail project={project} categoryConfig={categoryConfig} relatedProjects={relatedProjects} />
    </MainLayout>
  );
}