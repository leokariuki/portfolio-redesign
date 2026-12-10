"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MenuIcon, XIcon, GithubIcon, LinkedinIcon, MediumIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/data/site";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Heading";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = siteConfig.navItems.filter((item) => !item.external);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur-sm border-b border-line" : "bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between gap-6 py-4" role="navigation" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2" aria-label="Leo Kariuki - Home">
            <span className="font-mono text-mono-sm text-bone">Leo Kariuki</span>
            <Label className="text-faint">Data & AI</Label>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-mono-sm text-muted transition-colors duration-fast hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {siteConfig.social
              .filter((s) => s.platform !== "email")
              .map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted hover:text-mint transition-colors duration-fast"
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
          </div>

          <button
            className="md:hidden p-2 text-bone hover:text-mint transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-line animate-in slide-in-from-top-2 duration-300">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="font-mono text-mono-sm text-muted hover:text-bone transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 pt-4 border-t border-line-soft">
                {siteConfig.social
                  .filter((s) => s.platform !== "email")
                  .map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-muted hover:text-mint transition-colors"
                    >
                      {getSocialIcon(social.platform, 20)}
                    </a>
                  ))}
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}

function getSocialIcon(platform: string, size = 18) {
  const icons = {
    github: <GithubIcon size={size} aria-hidden="true" />,
    linkedin: <LinkedinIcon size={size} aria-hidden="true" />,
    medium: <MediumIcon size={size} aria-hidden="true" />,
  };
  return icons[platform as keyof typeof icons] || null;
}