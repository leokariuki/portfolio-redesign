"use client";

import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content/data/projects";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardMedia, CardBody } from "@/components/ui/Card";

export function WorkContent() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured).sort((a, b) => a.order - b.order);

  return (
    <>
      <Section id="work" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Selected Work" />

          {/* Featured Projects - Large Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
            {featuredProjects.map((project, index) => (
              <article
                key={project.slug}
                className="reveal group"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Link href={`/work/${project.category}/${project.slug}`} className="block">
                  <Card hover bordered className="h-full flex flex-col overflow-hidden">
                    <CardMedia
                      className="aspect-video bg-ink-3 rounded-t-card border-b border-line overflow-hidden"
                      minHeight="min-h-[220px]"
                    >
                      {project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={`${project.title} interface preview`}
                          fill
                          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-muted">
                          Project preview
                        </div>
                      )}
                      {project.chip && (
                        <span className="absolute top-3 right-3 chip text-[9px]">
                          <span className="dot" style={{ animation: "none", margin: 0 }} />
                          {project.chip}
                        </span>
                      )}
                    </CardMedia>
                    <CardBody className="flex-1 flex flex-col p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="tag">{project.category.replace("-", " ").toUpperCase()}</span>
                      </div>
                      <h3 className="font-display font-light text-xl text-bone tracking-tight mb-3 line-clamp-2 group-hover:text-mint transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-body-sm text-muted mb-4 flex-1 line-clamp-3">
                        {project.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="tag text-[10px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto pt-4 border-t border-line-soft">
                        <span className="btn btn-primary group inline-flex text-sm">
                          View Case Study
                        </span>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              </article>
            ))}
          </div>

          {/* Other Projects - Compact Cards */}
          {otherProjects.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <article
                  key={project.slug}
                  className="reveal"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Link href={`/work/${project.category}/${project.slug}`} className="block">
                    <Card hover bordered className="h-full flex flex-col overflow-hidden">
                      <CardMedia
                        className="aspect-video bg-ink-3 rounded-t-card border-b border-line overflow-hidden"
                        minHeight="min-h-[180px]"
                      >
                        {project.thumbnail ? (
                          <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 ease-out-expo hover:scale-[1.02]"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-muted">
                            Preview
                          </div>
                        )}
                      </CardMedia>
                      <CardBody className="flex-1 flex flex-col p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="tag text-[9px]">{project.category.replace("-", " ").toUpperCase()}</span>
                        </div>
                        <h4 className="font-display font-light text-lg text-bone mb-2 line-clamp-1 group-hover:text-mint transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-body-sm text-muted mb-3 flex-1 line-clamp-2">
                          {project.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span key={tech} className="tag text-[9px]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </CardBody>
                    </Card>
                  </Link>
                </article>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/work" className="btn btn-primary group inline-flex">
              View All Projects
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}