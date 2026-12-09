"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon, MediumIcon, MapPinIcon } from "@/components/ui/SocialIcons";
import { heroContent } from "@/content/data/site";
import { Container } from "@/components/ui/Container";
import { Heading, Label } from "@/components/ui/Heading";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const blobs = [
      { x: 0.22, y: 0.62, r: 0.62, c: [18, 70, 58], vx: 0.00007, vy: -0.00005 },
      { x: 0.72, y: 0.34, r: 0.52, c: [158, 209, 193], vx: -0.00006, vy: 0.00004, a: 0.3 },
      { x: 0.52, y: 0.8, r: 0.58, c: [120, 86, 42], vx: 0.00005, vy: 0.00006 },
      { x: 0.86, y: 0.72, r: 0.46, c: [30, 58, 92], vx: -0.00004, vy: -0.00007 },
      { x: 0.1, y: 0.24, r: 0.4, c: [70, 32, 44], vx: 0.00006, vy: 0.00003 },
    ];

    function resize() {
      const c = canvas!;
      const context = ctx!;
      const rect = c.getBoundingClientRect();
      c.width = Math.max(1, Math.round(rect.width * dpr));
      c.height = Math.max(1, Math.round(rect.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time: number) {
      const c = canvas!;
      const context = ctx!;
      const rect = c.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      context.globalCompositeOperation = "source-over";
      context.fillStyle = "#0E100E";
      context.fillRect(0, 0, w, h);

      context.globalCompositeOperation = "lighter";
      const m = Math.max(w, h);

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        const px = (b.x + Math.sin(time * b.vx + i) * 0.06) * w;
        const py = (b.y + Math.cos(time * b.vy + i * 1.7) * 0.05) * h;
        const rad = b.r * m * (0.92 + Math.sin(time * 0.00008 + i) * 0.08);
        const g = context.createRadialGradient(px, py, 0, px, py, rad);
        const a = b.a || 0.42;
        g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${a})`);
        g.addColorStop(0.55, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${a * 0.28})`);
        g.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`);
        context.fillStyle = g;
        context.beginPath();
        context.arc(px, py, rad, 0, Math.PI * 2);
        context.fill();
      }
    }

    resize();
    draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      const loop = (now: number) => {
        draw(now);
        animationRef.current = requestAnimationFrame(loop);
      };
      animationRef.current = requestAnimationFrame(loop);
    }

    return () => {
      ro.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <header className="hero relative min-h-screen flex items-end" id="top">
      {mounted && (
        <div className="field absolute inset-[clamp(12px,2.4vw,28px)] rounded-[8px] overflow-hidden border border-line-soft bg-[#0E100E]">
          <canvas ref={canvasRef} className="w-full h-full block opacity-90" aria-hidden="true" />
          <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay" style={{
            backgroundImage: `url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.42'/%3E%3C/svg%3E")`,
          }} />
        </div>
      )}

      <div className="relative z-10 w-full">
        <Container>
          <div className="hero-inner pb-[clamp(40px,7vh,90px)]">
            <Label className="text-bone-dim">Data Scientist &amp; AI Engineer — Nairobi</Label>

            <Heading level={1} className="mt-5 max-w-[16ch] text-bone text-balance">
              Turning complex data into decisions people can <em className="font-prose italic font-light text-mint">act on</em>.
            </Heading>

            <p className="lede mt-7 max-w-[52ch] text-bone-dim">
              I build machine learning, NLP and LLM systems — and the quiet automation around them —
              so a team stops guessing and starts deciding. Lately that has meant a carpooling service
              for villages in rural Spain.
            </p>

            <div className="hero-meta mt-10 flex flex-wrap items-center gap-3 md:gap-8 pt-6 border-t border-line">
              <span className="label flex items-center gap-2 text-bone-dim">
                <span className="dot" style={{ animation: "none" }} />
                Open to work &amp; collaborations
              </span>
              <span className="label text-bone-dim">MSc Data Science · University of East London</span>
              <span className="label text-bone-dim flex items-center gap-1">
                <MapPinIcon size={14} className="w-3 h-3" aria-hidden="true" />
                1.2921° S, 36.8219° E
              </span>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4 md:gap-8">
              <Link href={heroContent.ctaPrimary.href} className="btn btn-primary group">
                {heroContent.ctaPrimary.label}
              </Link>
              <Link href={heroContent.ctaSecondary.href} className="btn group">
                {heroContent.ctaSecondary.label}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4" role="list" aria-label="Social links">
              {heroContent.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted hover:text-mint transition-colors duration-fast flex items-center gap-2"
                >
                  {getSocialIcon(social.platform, 20)}
                  <span className="font-mono text-mono-xs hidden sm:inline">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}

function getSocialIcon(platform: string, size = 20) {
  const icons = {
    github: <GithubIcon size={size} aria-hidden="true" />,
    linkedin: <LinkedinIcon size={size} aria-hidden="true" />,
    medium: <MediumIcon size={size} aria-hidden="true" />,
  };
  return icons[platform as keyof typeof icons] || null;
}