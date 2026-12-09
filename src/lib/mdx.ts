import fs from "fs";
import path from "path";
import matter from "gray-matter";

const projectsDirectory = path.join(process.cwd(), "src/content/projects");
const publicationsDirectory = path.join(process.cwd(), "src/content/publications");

export function getProjectSlugs(): string[] {
  if (!fs.existsSync(projectsDirectory)) return [];
  return fs.readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

export function getPublicationSlugs(): string[] {
  if (!fs.existsSync(publicationsDirectory)) return [];
  return fs.readdirSync(publicationsDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

export function getProjectBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx?$/, "");
  const fullPath = path.join(projectsDirectory, `${realSlug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    const altPath = path.join(projectsDirectory, `${realSlug}.md`);
    if (!fs.existsSync(altPath)) return null;
    const fileContents = fs.readFileSync(altPath, "utf8");
    const { data, content } = matter(fileContents);
    return { slug: realSlug, frontMatter: data, content };
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return { slug: realSlug, frontMatter: data, content };
}

export function getPublicationBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx?$/, "");
  const fullPath = path.join(publicationsDirectory, `${realSlug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    const altPath = path.join(publicationsDirectory, `${realSlug}.md`);
    if (!fs.existsSync(altPath)) return null;
    const fileContents = fs.readFileSync(altPath, "utf8");
    const { data, content } = matter(fileContents);
    return { slug: realSlug, frontMatter: data, content };
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return { slug: realSlug, frontMatter: data, content };
}

export function getAllProjects() {
  const slugs = getProjectSlugs();
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is NonNullable<typeof project> => project !== null)
    .sort((a, b) => (a.frontMatter.order || 0) - (b.frontMatter.order || 0));
}

export function getAllPublications() {
  const slugs = getPublicationSlugs();
  return slugs
    .map((slug) => getPublicationBySlug(slug))
    .filter((pub): pub is NonNullable<typeof pub> => pub !== null)
    .sort((a, b) => (b.frontMatter.date || "").localeCompare(a.frontMatter.date || ""));
}