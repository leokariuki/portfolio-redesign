"use client";

import { MailIcon, LinkedinIcon, GithubIcon, MediumIcon, SendIcon } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading, Label } from "@/components/ui/Heading";

export function ContactContent() {
  return (
    <>
      <Section id="contact" className="border-t border-line-soft">
        <Container>
          <div className="text-center py-12 md:py-16 max-w-3xl mx-auto">
            <Label className="text-mint mb-4">Contact</Label>
            <Heading level={2} className="text-bone mb-6">
              Let&apos;s build something <em className="font-prose italic font-light text-mint">worth using</em>.
            </Heading>
            <p className="text-body-lg text-muted mb-10 max-w-xl mx-auto">
              I&apos;m open to professional opportunities, data science and AI collaborations, research discussions,
              and digital transformation and automation projects.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="mailto:leokariuki98@gmail.com"
                className="btn btn-primary group inline-flex"
              >
                <SendIcon size={16} aria-hidden="true" />
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/leokariuki/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn group inline-flex"
              >
                <LinkedinIcon size={16} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line-soft bg-ink/30">
        <Container>
          <div className="grid md:grid-cols-4 gap-6 md:gap-8">
            <article className="reveal p-6 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors" style={{ transitionDelay: "0ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-mint/10 flex items-center justify-center text-mint">
                  <MailIcon size={20} aria-hidden="true" />
                </div>
                <div>
                  <Label className="text-faint mb-1">Email</Label>
                  <Heading level={3} className="text-bone">leokariuki98@gmail.com</Heading>
                </div>
              </div>
              <p className="text-body-sm text-muted">
                Best for professional inquiries, project proposals and collaboration discussions.
              </p>
            </article>

            <article className="reveal p-6 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors" style={{ transitionDelay: "100ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-mint/10 flex items-center justify-center text-mint">
                  <LinkedinIcon size={20} aria-hidden="true" />
                </div>
                <div>
                  <Label className="text-faint mb-1">LinkedIn</Label>
                  <Heading level={3} className="text-bone">/in/leokariuki</Heading>
                </div>
              </div>
              <p className="text-body-sm text-muted">
                Professional network, project updates and industry discussions.
              </p>
            </article>

            <article className="reveal p-6 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors" style={{ transitionDelay: "200ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-mint/10 flex items-center justify-center text-mint">
                  <GithubIcon size={20} aria-hidden="true" />
                </div>
                <div>
                  <Label className="text-faint mb-1">GitHub</Label>
                  <Heading level={3} className="text-bone">@leokariuki</Heading>
                </div>
              </div>
              <p className="text-body-sm text-muted">
                Open source projects, code samples and technical writing.
              </p>
            </article>

            <article className="reveal p-6 bg-ink-2 rounded-card border border-line-soft hover:border-mint/30 transition-colors" style={{ transitionDelay: "300ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-mint/10 flex items-center justify-center text-mint">
                  <MediumIcon size={20} aria-hidden="true" />
                </div>
                <div>
                  <Label className="text-faint mb-1">Medium</Label>
                  <Heading level={3} className="text-bone">@leokariuki</Heading>
                </div>
              </div>
              <p className="text-body-sm text-muted">
                Articles on AI, data science, automation and digital transformation.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line-soft">
        <Container>
          <div className="max-w-2xl mx-auto">
            <Heading level={2} className="text-center mb-8">Send a Message</Heading>

            <form className="space-y-6" action="https://formspree.io/f/your-form-id" method="POST">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="label text-faint mb-2 block">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-ink-2 border border-line rounded-card text-bone placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-mint focus:border-transparent transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label text-faint mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-ink-2 border border-line rounded-card text-bone placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-mint focus:border-transparent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="label text-faint mb-2 block">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 bg-ink-2 border border-line rounded-card text-bone focus:outline-none focus:ring-2 focus:ring-mint focus:border-transparent transition-colors appearance-none"
                >
                  <option value="" disabled>Select a topic</option>
                  <option value="professional">Professional Opportunity</option>
                  <option value="collaboration">Data Science / AI Collaboration</option>
                  <option value="research">Research Discussion</option>
                  <option value="automation">Digital Transformation / Automation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="label text-faint mb-2 block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-ink-2 border border-line rounded-card text-bone placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-mint focus:border-transparent transition-colors resize-y min-h-[150px]"
                  placeholder="Tell me about your project, opportunity or question..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary group w-full sm:w-auto px-8 py-3"
              >
                <SendIcon size={16} aria-hidden="true" />
                Send Message
              </button>

              <p className="label text-faint text-center">
                By submitting, you agree to our privacy policy. No spam, ever.
              </p>
            </form>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line-soft bg-ink/30 py-6 md:py-10">
        <Container className="text-center">
          <p className="label text-faint">
            Built with Next.js · Styled with Tailwind · Deployed on Vercel
          </p>
          <p className="label text-faint mt-1">
            © {new Date().getFullYear()} Leo Kariuki · Open to data science, AI &amp; analytics roles
          </p>
          <p className="label text-faint mt-1 flex items-center justify-center gap-1">
            <span>1.2921° S, 36.8219° E</span>
          </p>
        </Container>
      </Section>
    </>
  );
}