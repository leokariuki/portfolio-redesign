"use client";

import React from "react";
import { BookOpenIcon, BrainIcon, ZapIcon, FlaskConicalIcon, DatabaseIcon, ShieldIcon } from "@/components/ui/SocialIcons";
import { researchInterests, education } from "@/content/data/education";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Heading, Label } from "@/components/ui/Heading";

const researchIcons = {
  "ai-ml": BrainIcon,
  "predictive-analytics": ZapIcon,
  "ai-evaluation": FlaskConicalIcon,
  "ai-automation": BrainIcon,
  "data-driven-decisions": DatabaseIcon,
  "responsible-ai": ShieldIcon,
};

export function ResearchContent() {
  const currentEducation = education.find((e) => e.current);

  return (
    <>
      <Section id="research" className="border-t border-line-soft">
        <Container>
          <SectionHeader title="Research &amp; AI Interests" subtitle="An evolving research journey" />

          <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-20">
            <div className="md:col-span-7">
              <p className="reveal font-display font-light text-3xl md:text-4xl text-bone tracking-tight leading-[1.16] max-w-[22ch] text-balance mb-8">
                My ongoing <em className="font-prose italic font-light text-mint">MSc in Data Science</em> at the University of East London
                complements my practical AI research interests and professional work.
              </p>

              {currentEducation && (
                <div className="reveal p-6 md:p-8 bg-ink-2 rounded-card border border-line-soft" style={{ transitionDelay: "200ms" }}>
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpenIcon size={24} className="w-6 h-6 text-mint" aria-hidden="true" />
                    <div>
                      <Heading level={3} className="text-bone">{currentEducation.degree}</Heading>
                      <Label className="text-muted">{currentEducation.institution}</Label>
                    </div>
                  </div>
                  <Label className="text-faint mb-4">{currentEducation.period} &middot; Ongoing</Label>
                  <p className="text-body-md text-muted leading-relaxed">
                    {currentEducation.description}
                  </p>
                </div>
              )}

              <div className="reveal mt-10" style={{ transitionDelay: "300ms" }}>
                <Heading level={3} className="mb-6">Connecting Academic &amp; Professional Work</Heading>
                <p className="text-body-md text-muted leading-relaxed max-w-2xl mb-6">
                  My postgraduate studies aren&apos;t separate from my professional practice &mdash; they inform each other.
                  Coursework in advanced machine learning, statistical modelling, and AI ethics directly shapes
                  how I approach real-world problems at BienesDar and in my AI evaluation work at HumanSignal.
                </p>
                <a
                  href="https://medium.com/@leokariuki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group inline-flex"
                >
                  Follow Research Updates on Medium
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="reveal sticky top-24 p-6 bg-ink-2 rounded-card border border-line-soft" style={{ transitionDelay: "100ms" }}>
                <Heading level={3} className="mb-4">Research Interests</Heading>
                <p className="text-body-sm text-muted mb-6">
                  These areas represent my evolving exploration &mdash; not completed publications or academic achievements.
                </p>
                <div className="space-y-4">
                  {researchInterests.map((interest) => (
                    <article
                      key={interest.id}
                      className="p-4 bg-ink-3 rounded-card border border-line-soft hover:border-mint/30 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-mint/10 flex items-center justify-center flex-shrink-0">
                          {React.createElement(researchIcons[interest.id as keyof typeof researchIcons] || BrainIcon, {
                            size: 20,
                            className: "w-5 h-5 text-mint",
                            "aria-hidden": "true",
                          })}
                        </div>
                        <div>
                          <h4 className="font-display font-light text-base text-bone mb-1">{interest.title}</h4>
                          <p className="text-body-sm text-muted">{interest.description}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="research-detail" className="border-t border-line-soft bg-ink/30">
        <Container>
          <SectionHeader title="Research Areas in Detail" subtitle="Deeper exploration of each interest" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchInterests.map((interest) => (
              <article
                key={interest.id}
                className="reveal p-6 md:p-8 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-mint/10 flex items-center justify-center mb-4">
                  {React.createElement(researchIcons[interest.id as keyof typeof researchIcons] || BrainIcon, {
                    size: 24,
                    className: "w-6 h-6 text-mint",
                    "aria-hidden": "true",
                  })}
                </div>
                <h4 className="font-display font-light text-xl text-bone mb-3">{interest.title}</h4>
                <p className="text-body-md text-muted leading-relaxed mb-6">{interest.description}</p>

                <div className="flex flex-wrap gap-2">
                  {getInterestTags(interest.id).map((tag) => (
                    <span key={tag} className="tag text-[9px]">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

function getInterestTags(interestId: string): string[] {
  const tags: Record<string, string[]> = {
    "ai-ml": ["Deep Learning", "LLMs", "Computer Vision", "NLP"],
    "predictive-analytics": ["Time Series", "Regression", "Classification", "Forecasting"],
    "ai-evaluation": ["Benchmarking", "Red Teaming", "Bias Detection", "Safety"],
    "ai-automation": ["RAG", "Agents", "Workflows", "Human-in-the-loop"],
    "data-driven-decisions": ["Dashboards", "A/B Testing", "Causal Inference", "Storytelling"],
    "responsible-ai": ["Transparency", "Fairness", "Privacy", "Governance"],
  };
  return tags[interestId] || [];
}