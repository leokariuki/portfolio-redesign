"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects } from "@/content/data/projects";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CardMedia, CardBody } from "@/components/ui/Card";
import { Label } from "@/components/ui/Heading";

export function FeaturedWork() {
  const featuredProjects = getFeaturedProjects().slice(0, 3);

  return (
    <Section id="work" className="border-t border-line-soft">
      <Container>
        <SectionHeader title="Selected Work" subtitle="Most recent first — 01 to 03" />

        <div className="space-y-0">
          {featuredProjects.map((project, index) => (
            <article
              key={project.slug}
              className={`reveal proj ${index % 2 === 1 ? "flip" : ""} border-t border-line-soft first:border-t-0 first:pt-0`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center py-12 md:py-16">
                <div className={`md:col-span-7 ${index % 2 === 1 ? "md:col-start-6" : ""}`}>
                  <CardMedia
                    className="aspect-video bg-ink-3 rounded-card border border-line overflow-hidden"
                    minHeight="min-h-[300px]"
                  >
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} interface preview`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out-expo hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={index === 0}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted">
                        Project preview
                      </div>
                    )}
                  </CardMedia>
                </div>

                <div className={`md:col-span-5 ${index % 2 === 1 ? "md:col-start-1" : "md:col-start-8"}`}>
                  <CardBody className="p-0">
                    <Label className="text-faint mb-4">0{index + 1} — {index === 0 ? "Most recent" : ""}</Label>

                    {project.chip && (
                      <span className="chip mb-4">
                        <span className="dot" style={{ animation: "none", margin: 0 }} />
                        {project.chip}
                      </span>
                    )}

                    <h3 className="font-display font-light text-project-title text-bone tracking-tight mb-4 text-balance">
                      {project.title}
                    </h3>

                    <p className="text-body-lg text-bone mb-4 max-w-[44ch]">
                      {project.shortDescription}
                    </p>

                    <p className="detail text-muted mb-6 max-w-[50ch]">
                      {project.problem}
                    </p>

                    {project.facts && project.facts.length > 0 && (
                      <ul className="facts flex flex-wrap gap-2 mb-6" role="list">
                        {project.facts.map((fact, i) => (
                          <li key={i} className="fact">
                            {fact.label}{fact.value && <span className="ml-2 font-normal">{fact.value}</span>}
                          </li>
                        ))}
                      </ul>
                    )}

                    <ul className="tags flex flex-wrap gap-2 mb-6" role="list">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="links flex flex-wrap items-center gap-3 md:gap-6">
                      {project.links.map((link, i) => (
                        <Link
                          key={i}
                          href={link.url}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className={`btn group ${link.primary ? "btn-primary" : ""}`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </CardBody>
                </div>
              </div>
            </article>
          ))}

          <div className="text-center py-12">
            <Link href="/work" className="btn btn-primary group inline-flex">
              View All Projects
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}