"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon, ExternalLinkIcon, TagIcon } from "@/components/ui/SocialIcons";
import { Project, ProjectCategoryConfig } from "@/lib/types";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, Label, LabelSm } from "@/components/ui/Heading";

interface ProjectDetailProps {
  project: Project;
  categoryConfig?: ProjectCategoryConfig;
  relatedProjects: Project[];
}

export function ProjectDetail({ project, categoryConfig, relatedProjects }: ProjectDetailProps) {
  return (
    <>
      <Section className="border-t border-line-soft pt-6 md:pt-10" aria-labelledby="project-title">
        <Container>
          <nav className="mb-8 md:mb-12" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-mint transition-colors font-mono text-mono-sm">
                  Home
                </Link>
              </li>
              <li aria-hidden="true"><span className="text-line">/</span></li>
              <li>
                <Link href="/work" className="text-muted hover:text-mint transition-colors font-mono text-mono-sm">
                  Work
                </Link>
              </li>
              <li aria-hidden="true"><span className="text-line">/</span></li>
              <li>
                {categoryConfig && (
                  <Link
                    href={`/work#${categoryConfig.id}`}
                    className="text-muted hover:text-mint transition-colors font-mono text-mono-sm"
                  >
                    {categoryConfig.title}
                  </Link>
                )}
              </li>
              <li aria-hidden="true"><span className="text-line">/</span></li>
              <li aria-current="page" className="text-bone font-mono text-mono-sm">
                {project.title}
              </li>
            </ol>
          </nav>

          <header className="mb-12 md:mb-16">
            <div className="flex items-center gap-2 mb-4">
              {categoryConfig && (
                <Label className="text-mint">{categoryConfig.title}</Label>
              )}
              <LabelSm className="text-faint">Case Study</LabelSm>
            </div>

            <h1 id="project-title" className="font-display font-light text-hero-title text-bone tracking-tight text-balance mb-6">
              {project.title}
            </h1>

            <p className="text-body-lg text-bone max-w-[44ch] mb-8">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-8 text-muted">
              <div className="flex items-center gap-2">
                <TagIcon size={16} className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-mono-sm">{project.category.replace("-", " ").toUpperCase()}</span>
              </div>
              {project.facts && project.facts.map((fact, i) => (
                <div key={i} className="flex items-center gap-2 fact">
                  {fact.label}{fact.value && <span className="ml-2 font-normal">{fact.value}</span>}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 md:gap-6">
              {project.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={`btn group ${link.primary ? "btn-primary" : ""}`}
                >
                  {link.label}
                  {link.external && <ExternalLinkIcon size={16} aria-hidden="true" />}
                </a>
              ))}
            </div>
          </header>
        </Container>
      </Section>

      <Section className="border-t border-line-soft">
        <Container>
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-8 space-y-12 md:space-y-16">
              <article>
                <Heading level={2} className="mb-6">The Problem</Heading>
                <p className="detail text-muted leading-relaxed max-w-3xl">{project.problem}</p>
              </article>

              <article>
                <Heading level={2} className="mb-6">My Role &amp; Contribution</Heading>
                <p className="detail text-muted leading-relaxed max-w-3xl">{project.role}</p>
              </article>

              <article>
                <Heading level={2} className="mb-6">Technologies Used</Heading>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </article>

              {project.results && project.results.length > 0 && (
                <article>
                  <Heading level={2} className="mb-6">Results &amp; Impact</Heading>
                  <ul className="space-y-4" role="list">
                    {project.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3 p-4 bg-ink-2 rounded-card border border-line-soft">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-mint/10 flex items-center justify-center text-mint">
                          {i + 1}
                        </span>
                        <p className="text-body-md text-bone leading-relaxed">{result}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {project.images && project.images.length > 0 && (
                <article>
                  <Heading level={2} className="mb-6">Project Visuals</Heading>
                  <div className="grid md:grid-cols-2 gap-6">
                    {project.images.map((img, i) => (
                      <figure key={i} className="rounded-card overflow-hidden border border-line bg-ink-3">
                        <Image
                          src={img}
                          alt={`${project.title} - screenshot ${i + 1}`}
                          fill
                          className="object-cover aspect-video"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </figure>
                    ))}
                  </div>
                </article>
              )}
            </div>

            <aside className="md:col-span-4">
              <div className="sticky top-24 space-y-8">
                <div className="bg-ink-2 rounded-card border border-line-soft p-6">
                  <Heading level={3} className="mb-4">Project Details</Heading>
                  <dl className="space-y-4">
                    <div>
                      <dt className="label text-faint mb-1">Category</dt>
                      <dd className="text-body-md text-bone">
                        {categoryConfig?.title || project.category.replace("-", " ").toUpperCase()}
                      </dd>
                    </div>
                    <div>
                      <dt className="label text-faint mb-1">Technologies</dt>
                      <dd className="flex flex-wrap gap-1">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tag text-[9px]">{tech}</span>
                        ))}
                      </dd>
                    </div>
                    {project.facts && project.facts.length > 0 && (
                      <div>
                        <dt className="label text-faint mb-2">Key Facts</dt>
                        <dd className="space-y-2">
                          {project.facts.map((fact, i) => (
                            <div key={i} className="fact text-sm">{fact.label}{fact.value && <span className="ml-2 font-normal">{fact.value}</span>}</div>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="bg-ink-2 rounded-card border border-line-soft p-6">
                    <Heading level={3} className="mb-4">Related Projects</Heading>
                    <div className="space-y-4">
                      {relatedProjects.map((rp) => (
                        <Link
                          key={rp.slug}
                          href={`/work/${rp.category}/${rp.slug}`}
                          className="group flex items-start gap-3 p-3 bg-ink-3 rounded-card border border-line hover:border-mint/30 transition-colors"
                        >
                          <div className="w-14 h-14 flex-shrink-0 rounded-card overflow-hidden bg-ink border border-line">
                            {rp.thumbnail ? (
                              <Image src={rp.thumbnail} alt={rp.title} fill className="object-cover" />
                            ) : (
                              <div className="flex items-center justify-center h-full text-muted text-xs">Preview</div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-display font-light text-base text-bone group-hover:text-mint transition-colors line-clamp-1">
                              {rp.title}
                            </h4>
                            <LabelSm className="text-faint">{rp.category.replace("-", " ").toUpperCase()}</LabelSm>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line-soft">
        <Container className="text-center py-12 md:py-16">
          <Link href="/work" className="btn group inline-flex">
            <ArrowLeftIcon size={16} aria-hidden="true" />
            Back to All Projects
          </Link>
        </Container>
      </Section>
    </>
  );
}