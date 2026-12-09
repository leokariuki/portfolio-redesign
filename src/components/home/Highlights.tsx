"use client";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";

interface HighlightStat {
  value: string;
  label: string;
  description?: string;
}

const highlights: HighlightStat[] = [
  {
    value: "3+",
    label: "Years Experience",
    description: "Professional experience across data analytics, data science, AI evaluation and digital technology projects",
  },
  {
    value: "67%",
    label: "Reporting Turnaround Reduction",
    description: "From ~6 weeks to ~2 weeks at Commission for University Education through data workflow improvements",
  },
  {
    value: "6+",
    label: "Major Projects Delivered",
    description: "Spanning digital platforms, ML models, AI applications and automation workflows",
  },
  {
    value: "1",
    label: "International Nonprofit",
    description: "BienesDar, Spain — digital projects, platform development and automation",
  },
];

export function Highlights() {
  return (
    <section className="section border-y border-line-soft" aria-labelledby="highlights-heading">
      <Container>
        <Heading id="highlights-heading" level={2} className="sr-only">
          Professional Highlights
        </Heading>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((stat, index) => (
            <article
              key={stat.label}
              className="reveal p-6 md:p-8 bg-ink-2 rounded-card border border-line-soft transition-all duration-slow"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="font-display font-light text-hero-title text-mint tracking-tight mb-2">
                {stat.value}
              </div>
              <h3 className="font-display font-light text-xl text-bone mb-2">
                {stat.label}
              </h3>
              {stat.description && (
                <p className="text-body-sm text-muted leading-relaxed">
                  {stat.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}