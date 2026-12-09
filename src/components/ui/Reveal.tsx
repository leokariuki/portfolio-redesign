"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function Reveal({ children, delay = 0, className = "", once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(element);
          } else if (!once) {
            setIsVisible(false);
          }
        },
        {
          rootMargin: "0px 0px -12% 0px",
          threshold: 0.08,
        }
      );

      observer.observe(element);
      return () => observer.disconnect();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, once]);

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-[900ms] ease-out-expo
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[22px]"}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function StaggeredReveal({
  children,
  staggerDelay = 100,
  className = "",
}: {
  children: ReactNode[];
  staggerDelay?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <Reveal key={index} delay={index * staggerDelay}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}