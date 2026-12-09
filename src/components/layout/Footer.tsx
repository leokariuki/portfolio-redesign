import Link from "next/link";
import { GithubIcon, LinkedinIcon, MediumIcon, MailIcon, MapPinIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/data/site";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Heading";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line-soft bg-ink/50">
      <Container>
        <div className="py-12 md:py-16 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
            <Link href="/" className="flex items-center gap-2" aria-label="Leo Kariuki — Home">
              <span className="font-mono text-mono-sm text-bone">Leo Kariuki</span>
              <Label className="text-faint">Data & AI</Label>
            </Link>
            <p className="label text-faint max-w-xs">
              © {currentYear} Leo Kariuki · Open to data science, AI & analytics roles
            </p>
            <p className="label text-faint flex items-center gap-1">
              <MapPinIcon size={14} className="w-3 h-3" aria-hidden="true" />
              1.2921° S, 36.8219° E
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col items-center md:items-end gap-6">
            <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
              {siteConfig.navItems.slice(1).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-muted hover:text-mint transition-colors duration-fast"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4" role="list" aria-label="Social links">
              {siteConfig.social.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted hover:text-mint transition-colors duration-fast flex items-center gap-1"
                >
                  {getSocialIcon(social.platform, 18)}
                  <span className="hidden sm:inline font-mono text-mono-xs">{social.label}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="pt-8 border-t border-line-soft flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="label text-faint text-center md:text-left">
            Built with Next.js · Styled with Tailwind · Deployed on Vercel
          </p>
          <p className="label text-faint text-center md:text-right">
            CC BY 4.0 · East Africa Time (UTC+3)
          </p>
        </div>
      </Container>
    </footer>
  );
}

function getSocialIcon(platform: string, size = 18) {
  const icons = {
    github: <GithubIcon size={size} aria-hidden="true" />,
    linkedin: <LinkedinIcon size={size} aria-hidden="true" />,
    medium: <MediumIcon size={size} aria-hidden="true" />,
    email: <MailIcon size={size} aria-hidden="true" />,
  };
  return icons[platform as keyof typeof icons] || null;
}