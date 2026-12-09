import { ReactNode, forwardRef, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  bordered?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, hover = false, bordered = true, className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-card overflow-hidden transition-all duration-smooth ease-out-expo
          ${bordered ? "border border-line" : ""}
          ${hover ? "hover:border-bone/20 hover:-translate-y-1" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export function CardMedia({
  children,
  className = "",
  minHeight = "min-h-[230px]",
}: {
  children: ReactNode;
  className?: string;
  minHeight?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${minHeight} ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-6 md:p-8 ${className}`}>{children}</div>;
}