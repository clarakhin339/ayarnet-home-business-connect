import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

import { links } from "@/data/ayarnet";
import { ResilientImage } from "@/components/ayarnet/resilient-image";
import { ThemeToggle } from "@/components/ayarnet/theme-toggle";

const navigation = [
  { label: "Home", href: links.home },
  { label: "AYARCLOUD", href: links.ayarCloud },
  { label: "Contact", href: links.contact },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageId = useId();

  useEffect(() => {
    if (!languageOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLanguageOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-brand-deep/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-10">
        <a href={links.home} aria-label="AyarNet home" className="shrink-0 rounded-xl">
          <ResilientImage
            asset="logo"
            alt="AyarNet Internet & Cloud Services"
            width="1000"
            height="343"
            className="h-11 w-auto rounded-lg bg-white/95 object-contain px-2.5 py-1.5 ring-1 ring-white/10 sm:h-12 lg:h-14"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-md text-sm font-medium text-on-dark-muted transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-brand-deep"
            >
              {item.label}
            </a>
          ))}

          <ThemeToggle />

          <div ref={languageRef} className="relative">
            <button
              type="button"
              aria-expanded={languageOpen}
              aria-controls={languageId}
              onClick={() => setLanguageOpen((open) => !open)}
              className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-medium text-on-dark backdrop-blur-md transition-colors hover:border-accent-strong/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              English
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform ${languageOpen ? "rotate-180" : ""}`}
              />
            </button>
            {languageOpen && (
              <div
                id={languageId}
                className="absolute right-0 top-[calc(100%+0.75rem)] w-52 overflow-hidden rounded-2xl border border-foreground/10 bg-popover p-2 shadow-float"
              >
                <a
                  href="#"
                  onClick={() => setLanguageOpen(false)}
                  className="block rounded-xl bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground"
                >
                  English
                </a>
                <a
                  href="#"
                  onClick={() => setLanguageOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
                >
                  Myanmar (Burmese)
                </a>
              </div>
            )}
          </div>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-on-dark transition-colors hover:border-accent-strong/50 hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/8 bg-brand-deep px-5 pb-6 pt-3 shadow-card md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/8 py-4 text-base font-medium text-on-dark transition-colors hover:text-accent-strong"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-5">
              <p className="pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-on-dark-muted">English</p>
              <ThemeToggle />
            </div>
            <a href="#" className="rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-on-dark">
              English
            </a>
            <a
              href="#"
              className="mt-1 rounded-xl px-4 py-3 text-sm text-on-dark-muted transition-colors hover:bg-white/10 hover:text-on-dark"
            >
              Myanmar (Burmese)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
