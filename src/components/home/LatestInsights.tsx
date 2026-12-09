"use client";

import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon } from "@/components/ui/SocialIcons";
import { getPublications, publicationCategories } from "@/content/data/publications";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { LabelSm } from "@/components/ui/Heading";

export function LatestInsights() {
  const publications = getPublications();
  const hasPublications = publications.length > 0;

  return (
    <Section id="publications" className="border-t border-line-soft">
      <Container>
        <SectionHeader title="Publications &amp; Insights" subtitle="Latest thinking" />

        {hasPublications ? (
          <>
            <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
              <button className="tag bg-mint/10 border-mint/30 text-mint">All</button>
              {publicationCategories.map((cat) => (
                <button key={cat.id} className="tag">
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publications.slice(0, 6).map((pub, index) => (
                <article
                  key={pub.slug}
                  className="reveal"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card hover bordered className="h-full flex flex-col">
                    <CardBody className="flex-1 flex flex-col p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="tag">{pub.category}</span>
                        <LabelSm className="text-faint">{pub.date}</LabelSm>
                      </div>
                      <h3 className="font-display font-light text-xl text-bone tracking-tight mb-3 line-clamp-2">
                        {pub.title}
                      </h3>
                      <p className="text-body-sm text-muted mb-4 flex-1 line-clamp-3">
                        {pub.excerpt}
                      </p>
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

            <div className="text-center mt-10">
              <Link href="/publications" className="btn btn-primary group inline-flex">
                View All Insights
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-16 md:py-24">
            <BookOpenIcon size={48} className="w-16 h-16 mx-auto text-line-soft mb-6" aria-hidden="true" />
            <h2 className="font-display font-light text-section-title text-bone mb-4">
              Exploring ideas at the intersection of data, artificial intelligence and technology.
            </h2>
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
  );
}