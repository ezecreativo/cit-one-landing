import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "invert" | "ghost";
  className?: string;
};

const variants = {
  primary: "border-brand bg-brand text-white shadow-[0_14px_30px_rgba(11,124,244,0.20)]",
  secondary: "border-line bg-white text-[#111827]",
  invert: "border-white bg-white text-[#10203d]",
  ghost: "border-white/30 bg-white/10 text-white"
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 py-3.5 text-center text-base font-black leading-none transition hover:-translate-y-0.5 md:w-auto ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
