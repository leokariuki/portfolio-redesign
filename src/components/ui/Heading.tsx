import { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4;
  className?: string;
  accent?: boolean;
  id?: string;
}

export function Heading({
  children,
  level = 2,
  className = "",
  accent = false,
  id,
}: HeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  const baseStyles = "font-display font-light tracking-tight";
  const sizeStyles = {
    1: "text-hero-title",
    2: "text-section-title",
    3: "text-project-title",
    4: "text-xl font-normal",
  };

  return (
    <Tag id={id} className={`${baseStyles} ${sizeStyles[level]} ${className}`}>
      {typeof children === "string" && accent ? (
        <>
          {children.split(" ").map((word, i) =>
            word.includes("<em>") || word.includes("</em>") ? (
              <span key={i} dangerouslySetInnerHTML={{ __html: word }} />
            ) : (
              <span key={i}>{word} </span>
            )
          )}
        </>
      ) : (
        children
      )}
    </Tag>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`label ${className}`}>{children}</span>;
}

export function LabelSm({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`label-sm ${className}`}>{children}</span>;
}