import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "invert" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "border-brand bg-brand text-white shadow-[0_14px_30px_rgba(11,124,244,0.20)] hover:border-[#086fe0] hover:bg-[#086fe0]",
  secondary: "border-line bg-white text-[#111827] hover:border-[#cfd8e6] hover:bg-[#f7fbff]",
  invert: "border-white bg-white text-[#10203d] hover:border-[#eaf4ff] hover:bg-[#eaf4ff]",
  ghost: "border-white/30 bg-white/10 text-white hover:border-white/45 hover:bg-white/16"
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 py-3.5 text-center text-base font-black leading-none transition-colors duration-200 md:w-auto ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
