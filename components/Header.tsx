"use client";

import Link from "next/link";
import { useState } from "react";
import { navigationItems } from "@/lib/content";
import { Brand } from "./Brand";
import { Button } from "./Button";

type HeaderProps = {
  items?: typeof navigationItems;
  ctaHref?: string;
  ctaLabel?: string;
  brandHref?: string;
};

export function Header({
  items = navigationItems,
  ctaHref = "mailto:info@consultoresenit.com.ar",
  ctaLabel = "Solicitar demo",
  brandHref = "#inicio"
}: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 bg-gradient-to-b from-surface/95 via-surface/80 to-surface/0 px-4 pb-3 pt-5 md:px-8 md:pt-6 lg:fixed lg:left-0 lg:right-0 lg:top-0">
      <nav
        className="relative mx-auto grid min-h-[86px] w-full max-w-[1240px] grid-cols-[1fr_auto] items-center gap-4 rounded-full border border-white/70 bg-white/68 px-4 py-3 shadow-nav backdrop-blur-2xl backdrop-saturate-150 lg:min-h-[72px] lg:grid-cols-[auto_1fr_auto] lg:px-3 lg:pl-5"
        aria-label="Principal"
      >
        <Brand href={brandHref} />

        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          className="grid size-[68px] place-items-center rounded-full bg-ink text-white transition hover:bg-brand lg:hidden"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">Abrir menú</span>
          <span className="relative h-5 w-6">
            <span className="absolute left-0 top-0 h-0.5 w-6 rounded bg-white" />
            <span className="absolute left-0 top-2.5 h-0.5 w-6 rounded bg-white" />
            <span className="absolute bottom-0 left-0 h-0.5 w-6 rounded bg-white" />
          </span>
        </button>

        <div
          id="main-menu"
          className={`absolute left-0 right-0 top-[calc(100%+10px)] rounded-[28px] border border-white/70 bg-white/80 p-3 shadow-card backdrop-blur-2xl backdrop-saturate-150 lg:static lg:flex lg:items-center lg:justify-center lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none ${
            open ? "grid" : "hidden lg:flex"
          }`}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full border border-transparent px-5 py-4 text-base font-black text-[#172033] transition duration-200 hover:border-line hover:bg-white hover:text-brand hover:shadow-[0_8px_20px_rgba(6,29,72,0.08)] lg:px-[18px] lg:py-3.5"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Button href={ctaHref} className="hidden lg:inline-flex">
          {ctaLabel}
        </Button>
      </nav>
    </header>
  );
}
