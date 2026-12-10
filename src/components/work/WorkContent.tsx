"use client";

import Link from "next/link";
import Image from "next/image";
import { projects, projectCategories, getProjectsByCategory } from "@/content/data/projects";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CardMedia, CardBody } from "@/components/ui/Card";
import { Label, LabelSm } from "@/components/ui/Heading";

export function WorkContent() {
  return (
    <>
      <Section id="work" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Work / Projects" subtitle="Organised by category - most recent first" />

          {projectCategories.map((category, catIndex) => (
            <div key={category.id} className="reveal mb-16 md:mb-20" style={{ transitionDelay: `${catIndex * 200}ms` }}>
              <div className="mb-8 md:mb-12">
                <Label className="text-mint mb-2">{category.title}</Label>
                <p className="text-body-md text-muted max-w-2xl">{category.description}</p>
              </div>

              <div className="space-y-0">
                {getProjectsByCategory(category.id).map((project, projIndex) => (
                  <article
                    key={project.slug}
                    className={`reveal proj ${projIndex % 2 === 1 ? "flip" : ""} border-t border-line-soft first:border-t-0 first:pt-0`}
                    style={{ transitionDelay: `${catIndex * 200 + projIndex * 150}ms` }}
                  >
                    <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center py-12 md:py-16">
                      <div className={`md:col-span-7 ${projIndex % 2 === 1 ? "md:col-start-6" : ""}`}>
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
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted">
                              Project preview
                            </div>
                          )}
                        </CardMedia>
                      </div>

                      <div className={`md:col-span-5 ${projIndex % 2 === 1 ? "md:col-start-1" : "md:col-start-8"}`}>
                        <CardBody className="p-0">
                          <div className="flex items-center gap-2 mb-3">
                            <LabelSm className="text-faint">{category.title}</LabelSm>
                            <LabelSm className="text-faint">0{projIndex + 1}</LabelSm>
                          </div>

                          {project.chip && (
                            <span className="chip mb-4 inline-flex">
                              <span className="dot" style={{ animation: "none", margin: 0 }} />
                              {project.chip}
                            </span>
                          )}

                          <Link href={`/work/${project.category}/${project.slug}`}>
                            <h3 className="font-display font-light text-project-title text-bone tracking-tight mb-4 text-balance group-hover:text-mint transition-colors">
                              {project.title}
                            </h3>
                          </Link>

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
                            <Link
                              href={`/work/${project.category}/${project.slug}`}
                              className="btn btn-primary group"
                            >
                              View Case Study
                            </Link>
                            {project.links.map((link, i) => (
                              link.external && (
                                <a
                                  key={i}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn group"
                                >
                                  {link.label}
                                </a>
                              )
                            ))}
                          </div>
                        </CardBody>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </Section>

      <Section id="also-in-portfolio" className="border-t border-line-soft pt-0">
        <Container>
          <SectionHeader title="Also in the Portfolio" subtitle="Modelling &amp; analysis studies" />

          <div className="space-y-0">
            {projects
              .filter((p) => !p.featured)
              .sort((a, b) => a.order - b.order)
              .map((project, index) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.category}/${project.slug}`}
                  className="reveal grid grid-cols-1 md:grid-cols-[1fr_1.55fr] gap-4 md:gap-8 items-start py-6 border-t border-line-soft last:border-b border-line-soft hover:bg-bone/10 transition-colors duration-300 rounded-card"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col gap-3 p-4 md:pl-4">
                    <h4 className="font-display font-light text-lg text-bone hover:text-mint transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-body-sm text-muted">{project.shortDescription}</p>
                    <LabelSm className="text-faint">{project.category.replace("-", " ").toUpperCase()}</LabelSm>
                  </div>
                  <div className="hidden md:block aspect-video bg-ink-3 rounded-card border border-line overflow-hidden">
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted text-sm">Preview</div>
                    )}
                  </div>
                </Link>
              ))}
          </div>
        </Container>
      </Section>
    </>
  );
}