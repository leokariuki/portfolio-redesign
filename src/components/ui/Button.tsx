"use client";

import { forwardRef, AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType } from "react";
import { ArrowRightIcon } from "@/components/ui/SocialIcons";

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

type CommonProps = Omit<AnchorProps & ButtonProps, "as"> & {
  primary?: boolean;
  children: React.ReactNode;
  as?: ElementType;
};

export const Button = forwardRef<HTMLAnchorElement | HTMLButtonElement, CommonProps>(
  ({ primary = false, children, as = "a", className = "", ...props }, ref) => {
    const Component = as;
    const baseStyles =
      "inline-flex items-center gap-2 font-mono text-label uppercase tracking-widest transition-colors duration-fast";
    const primaryStyles = "text-mint border-b border-mint/30 hover:border-mint";
    const secondaryStyles = "text-muted border-b border-transparent hover:text-bone hover:border-line";

    return (
      <Component
        ref={ref as React.Ref<HTMLAnchorElement | HTMLButtonElement>}
        className={`${baseStyles} ${primary ? primaryStyles : secondaryStyles} ${className}`}
        {...props}
      >
        {children}
        <ArrowRightIcon size={16} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden="true" />
      </Component>
    );
  }
);

Button.displayName = "Button";