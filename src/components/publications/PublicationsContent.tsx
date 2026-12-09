"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, BookOpenIcon, CalendarIcon, ClockIcon } from "@/components/ui/SocialIcons";
import { getPublications, publicationCategories, getPublicationsByCategory } from "@/content/data/publications";
import type { Publication } from "@/lib/types";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Heading, LabelSm } from "@/components/ui/Heading";

export function PublicationsContent() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const publications = getPublications();
  const hasPublications = publications.length > 0;

  const filteredPublications = activeCategory === "all"
    ? publications
    : getPublicationsByCategory(activeCategory as Publication["category"]);

  return (
    <>
      <Section id="publications" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Publications &amp; Insights" subtitle="Editorial feed" />

          {hasPublications ? (
            <>
              <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter by category">
                <button
                  onClick={() => setActiveCategory("all")}
                  className={`tag transition-all duration-fast ${
                    activeCategory === "all"
                      ? "bg-mint/10 border-mint/30 text-mint"
                      : ""
                  }`}
                >
                  All
                  {publications.length > 0 && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-line text-[10px] font-mono">
                      {publications.length}
                    </span>
                  )}
                </button>
                {publicationCategories.map((cat) => {
                  const count = getPublicationsByCategory(cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`tag transition-all duration-fast ${
                        activeCategory === cat.id
                          ? "bg-mint/10 border-mint/30 text-mint"
                          : ""
                      }`}
                    >
                      {cat.label}
                      {count > 0 && (
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-line text-[10px] font-mono">
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {filteredPublications.length > 0 ? (
                <>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPublications.map((pub, index) => (
                      <article
                        key={pub.slug}
                        className="reveal"
                        style={{ transitionDelay: `${index * 100}ms` }}
                      >
                        <Card hover bordered className="h-full flex flex-col">
                          <div className="aspect-video bg-ink-3 rounded-t-card border-b border-line overflow-hidden relative">
                            {pub.thumbnail ? (
                              <Image
                                src={pub.thumbnail}
                                alt={pub.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex items-center justify-center h-full">
                                <BookOpenIcon size={36} className="w-12 h-12 text-line" aria-hidden="true" />
                              </div>
                            )}
                            {pub.featured && (
                              <span className="absolute top-3 right-3 chip text-[9px]">
                                Featured
                              </span>
                            )}
                          </div>
                          <CardBody className="flex-1 flex flex-col p-6">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="tag">{pub.category}</span>
                              <LabelSm className="text-faint flex items-center gap-1">
                                <CalendarIcon size={14} className="w-3 h-3" aria-hidden="true" />
                                {pub.date}
                              </LabelSm>
                            </div>
                            <h3 className="font-display font-light text-xl text-bone tracking-tight mb-3 line-clamp-2">
                              {pub.title}
                            </h3>
                            <p className="text-body-sm text-muted mb-4 flex-1 line-clamp-3">
                              {pub.excerpt}
                            </p>
                            <div className="flex items-center gap-2 text-faint mb-4">
                              <ClockIcon size={14} className="w-3 h-3" aria-hidden="true" />
                              <LabelSm>{pub.readTime}</LabelSm>
                            </div>
                            <Link
                              href={pub.url}
                              target={pub.external ? "_blank" : undefined}
                              rel={pub.external ? "noopener noreferrer" : undefined}
                              className="btn btn-primary group mt-auto"
                            >
                              Read Article
                            </Link>
                          </CardBody>
                        </Card>
                      </article>
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <Link href="https://medium.com/@leokariuki" target="_blank" rel="noopener noreferrer" className="btn btn-primary group inline-flex">
                      View All on Medium
                      <ArrowRightIcon size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </>
              ) : (
                <div className="text-center py-16 md:py-24">
                  <BookOpenIcon size={48} className="w-16 h-16 mx-auto text-line-soft mb-6" aria-hidden="true" />
                  <Heading level={2} className="text-bone mb-4">
                    Exploring ideas at the intersection of data, artificial intelligence and technology.
                  </Heading>
                  <p className="text-body-lg text-muted max-w-2xl mx-auto mb-8">
                    New insights and articles coming soon on AI research, machine learning, data analytics,
                    automation workflows and digital transformation.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href="https://medium.com/@leokariuki"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary group"
                    >
                      Follow on Medium
                      <ArrowRightIcon size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 md:py-24">
              <BookOpenIcon size={48} className="w-16 h-16 mx-auto text-line-soft mb-6" aria-hidden="true" />
              <Heading level={2} className="text-bone mb-4">
                Exploring ideas at the intersection of data, artificial intelligence and technology.
              </Heading>
              <p className="text-body-lg text-muted max-w-2xl mx-auto mb-8">
                New insights and articles coming soon on AI research, machine learning, data analytics,
                automation workflows and digital transformation.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://medium.com/@leokariuki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group"
                >
                  Follow on Medium
                  <ArrowRightIcon size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section id="newsletter" className="border-t border-line-soft bg-ink/30">
        <Container>
          <div className="max-w-2xl mx-auto text-center py-12 md:py-16">
            <Heading level={2} className="mb-4">The Letter L</Heading>
            <p className="text-body-lg text-muted mb-6 max-w-xl mx-auto">
              Occasional notes on data, AI and the craft of building things that work.
              No spam, just signal. Join 3,000+ readers.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="https://formspree.io/f/your-form-id" method="POST">
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-3 bg-ink-2 border border-line rounded-card text-bone placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-mint focus:border-transparent transition-colors"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-primary group whitespace-nowrap px-6">
                Subscribe
              </button>
            </form>
            <p className="label text-faint mt-4">By subscribing, you agree to our privacy policy.</p>
          </div>
        </Container>
      </Section>
    </>
  );
}