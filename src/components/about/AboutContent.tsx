"use client";

import Link from "next/link";
import Image from "next/image";
import { GraduationCapIcon, TargetIcon, BookOpenIcon, MapPinIcon } from "@/components/ui/SocialIcons";
import { experiences } from "@/content/data/experience";
import { education, researchInterests, techStack } from "@/content/data/education";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Heading, Label } from "@/components/ui/Heading";

export function AboutContent() {
  const techByCategory = techStack.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <>
      <Section id="about" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="About" subtitle="Nairobi, Kenya" />

          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-7">
              <p className="reveal font-display font-light text-3xl md:text-4xl text-bone tracking-tight leading-[1.16] max-w-[22ch] text-balance mb-12 md:mb-16">
                A model nobody understands changes <em className="font-prose italic font-light text-mint">nothing</em>.
                I build for the moment someone decides.
              </p>

              <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" style={{ transitionDelay: "200ms" }}>
                <div className="md:col-span-2">
                  <p className="text-body-lg text-bone leading-relaxed mb-6">
                    I&apos;m a data scientist and AI researcher with a strong foundation in business and commerce. I build intelligent systems that turn complex data into clear decisions and practical automations.
                  </p>
                  <p className="text-body-lg text-bone leading-relaxed mb-6">
                    My business background shapes how I approach analytics. I focus on using data and AI to streamline real processes, reduce manual work and improve how decisions get made.
                  </p>
                  <p className="text-body-lg text-bone leading-relaxed">
                    I research AI daily and share my thoughts through publications, staying close to both the technical and practical sides of the field.
                  </p>
                </div>
                <div>
                  <Label className="mb-3">Currently</Label>
                  <p className="text-body-md text-muted leading-relaxed">
                    Digital Projects Analyst at BienesDar.org (Spain) - building digital mobility platforms,
                    automation workflows and reporting systems for a social-impact nonprofit. Leading development of
                    CompartirCoche, a carpooling platform connecting 8,700+ Spanish municipalities, and a Make.com-powered
                    social media automation publishing to 4 platforms daily.
                  </p>
                </div>
                <div>
                  <Label className="mb-3">Studying</Label>
                  <p className="text-body-md text-muted leading-relaxed">
                    MSc Data Science at the University of East London. Researching applied ML, LLM evaluation frameworks
                    and RAG systems - bridging academic rigour with production-grade AI deployment.
                  </p>
                </div>
                <div>
                  <Label className="mb-3">Focus</Label>
                  <p className="text-body-md text-muted leading-relaxed">
                    Machine learning, NLP and RAG applications, plus the dashboards and workflows that put a result in front
                    of the person who has to act on it. Specialising in: predictive analytics, AI model evaluation,
                    end-to-end ML pipelines, and automation that augments (not replaces) human decision-making.
                  </p>
                </div>
                <div>
                  <Label className="mb-3">Stack</Label>
                  <p className="text-body-md text-muted leading-relaxed">
                    Python, pandas, scikit-learn, XGBoost, SQL and PostgreSQL, Tableau, TypeScript and Next.js, PHP, Make.com.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 space-y-8">
              <div className="reveal" style={{ transitionDelay: "300ms" }}>
                <div className="aspect-square rounded-card overflow-hidden border border-line bg-ink-3">
                  <Image
                    src="/images/profile.jpg"
                    alt="Leo Kariuki professional photo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="experience" className="border-t border-line-soft bg-ink/30">
        <Container>
          <SectionHeader title="Professional Experience" subtitle="Chronological - most recent first" />

          <div className="space-y-8">
            {experiences.map((exp, expIndex) => (
              <article key={exp.id} className="reveal" style={{ transitionDelay: `${expIndex * 150}ms` }}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <Label className="text-mint mb-1">{exp.organization}</Label>
                    <Heading level={3} className="text-bone">{exp.role}</Heading>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-muted">
                      <span className="flex items-center gap-1">
                        <MapPinIcon size={14} className="w-3 h-3" aria-hidden="true" />
                        {exp.location}
                      </span>
                      <span>{exp.period}</span>
                      {exp.current && <span className="chip"><span className="dot" style={{animation: 'none', margin: 0}} />Current</span>}
                    </div>
                  </div>
                </div>

                <p className="text-body-md text-muted leading-relaxed mb-6 max-w-3xl">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 && (
                  <ul className="grid sm:grid-cols-2 gap-3 mb-6" role="list">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="fact">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                {exp.projects && exp.projects.length > 0 && (
                  <div className="border-t border-line-soft pt-6">
                    <Label className="mb-4">Featured Projects</Label>
                    <div className="space-y-4">
                      {exp.projects.map((proj) => (
                        <Link
                          key={proj.slug}
                          href={`/work/${proj.category}/${proj.slug}`}
                          className="group flex items-start gap-4 p-4 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors"
                        >
                          <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-card overflow-hidden bg-ink-3 border border-line">
                            {proj.thumbnail ? (
                              <Image
                                src={proj.thumbnail}
                                alt={proj.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex items-center justify-center h-full text-muted text-xs">Preview</div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-display font-light text-lg text-bone group-hover:text-mint transition-colors">
                              {proj.title}
                            </h4>
                            <p className="text-body-sm text-muted mt-1 line-clamp-2">{proj.shortDescription}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {proj.technologies.slice(0, 3).map((tech) => (
                                <span key={tech} className="tag text-[9px]">{tech}</span>
                              ))}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="education" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Education &amp; Professional Development" subtitle="Academic foundation and continuous learning" />

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {education.map((edu, index) => (
              <article
                key={edu.id}
                className="reveal p-6 md:p-8 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCapIcon size={24} className="w-6 h-6 text-mint" aria-hidden="true" />
                  <div>
                    <Heading level={3} className="text-bone">{edu.degree}</Heading>
                    <Label className="text-muted">{edu.institution}</Label>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-faint mb-4">
                  <span>{edu.period}</span>
                  {edu.current && <span className="chip text-[9px]"><span className="dot" style={{animation: 'none', margin: 0}} />Ongoing</span>}
                </div>
                {edu.description && (
                  <p className="text-body-sm text-muted leading-relaxed">{edu.description}</p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-12 p-6 md:p-8 bg-ink-2 rounded-card border border-line-soft">
            <div className="flex items-center gap-3 mb-4">
              <BookOpenIcon size={24} className="w-6 h-6 text-mint" aria-hidden="true" />
              <Heading level={3} className="text-bone">Research Journey</Heading>
            </div>
            <p className="text-body-md text-muted leading-relaxed mb-6 max-w-3xl">
              My ongoing MSc in Data Science at the University of East London complements my practical AI research interests
              and professional work. This section represents an evolving research journey rather than claiming completed
              research publications or academic achievements that do not yet exist.
            </p>
            <a
              href="https://medium.com/@leokariuki"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary group inline-flex"
            >
              Follow on Medium
            </a>
          </div>
        </Container>
      </Section>

      <Section id="research-interests" className="border-t border-line-soft bg-ink/30">
        <Container>
          <SectionHeader title="Research Interests" subtitle="Evolving areas of exploration" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchInterests.map((interest, index) => (
              <article
                key={interest.id}
                className="reveal p-6 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <TargetIcon size={24} className="w-6 h-6 text-mint mb-3" aria-hidden="true" />
                <h4 className="font-display font-light text-xl text-bone mb-2">{interest.title}</h4>
                <p className="text-body-sm text-muted leading-relaxed">{interest.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="tech-stack" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Technology Stack" subtitle="Tools I work with daily" />

          <div className="space-y-8">
            {Object.entries(techByCategory).map(([category, technologies], catIndex) => (
              <div key={category} className="reveal" style={{ transitionDelay: `${catIndex * 150}ms` }}>
                <Label className="mb-4 capitalize">{category.replace("-", " ")}</Label>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}