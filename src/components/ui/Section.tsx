import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  noPadding?: boolean;
}

export function Section({ children, className = "", id, noPadding = false }: SectionProps) {
  return (
    <section id={id} className={`section ${noPadding ? "py-0" : ""} ${className}`}>
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ title, subtitle, className = "" }: SectionHeaderProps) {
  return (
    <div className={`section-head ${className}`}>
      <h2 className="font-display text-section-title text-bone">{title}</h2>
      {subtitle && <span className="label text-faint">{subtitle}</span>}
    </div>
  );
}