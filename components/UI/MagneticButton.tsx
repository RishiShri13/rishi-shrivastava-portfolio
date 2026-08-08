"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  cursorLabel?: string;
  className?: string;
  children: React.ReactNode;
};

export default function MagneticButton({
  href,
  onClick,
  type = "button",
  disabled,
  cursorLabel,
  className,
  children,
}: MagneticButtonProps) {
  const content = (
    <>
      <span className="glow" aria-hidden="true" />
      <span className="fill" aria-hidden="true" />
      {children}
      <ArrowRight size={16} />
    </>
  );

  const classes = cn("btn-magnetic", className);

  if (href) {
    return (
      <a href={href} className={classes} data-cursor={cursorLabel}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      data-cursor={cursorLabel}
    >
      {content}
    </button>
  );
}
