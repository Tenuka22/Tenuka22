"use client";

import { IconBrandGithub, IconMoon, IconSun } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { useTheme } from "@/lib/hooks/use-theme";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { hash: "home", label: "Home" },
  { hash: "about", label: "About" },
  { hash: "projects", label: "Projects" },
  { hash: "index", label: "Specs" },
  { hash: "skills", label: "Skills" },
  { hash: "contact", label: "Contact" },
] as const;

export const SiteNav = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-20 w-full transition-[background-color,backdrop-filter,border-color] duration-300",
        scrolled && "border-border bg-background/70 border-b backdrop-blur-md"
      )}
    >
      <div className="pointer-events-auto mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5 sm:px-12">
        <Link
          to="/"
          hash="home"
          className="text-foreground group flex items-center gap-3 py-1 text-sm font-medium tracking-tight"
        >
          <img
            src="/favicon.svg"
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-lg shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          Tenuka Omaljith
        </Link>

        <nav className="text-muted-foreground hidden items-center gap-8 text-sm md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className={cn(
                "hover:text-foreground relative flex flex-row items-center gap-1.5 transition-colors",
                link.label === "Home" && "text-foreground"
              )}
            >
              {link.label === "Home" ? (
                <span className="bg-foreground size-1 rounded-full" />
              ) : null}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="border-border bg-background/85 text-foreground hover:bg-accent flex size-9 items-center justify-center rounded-full border transition-colors"
          >
            {theme === "dark" ? (
              <IconMoon className="size-4" />
            ) : (
              <IconSun className="size-4" />
            )}
          </button>
          <a
            href="https://github.com/Tenuka22"
            target="_blank"
            rel="noreferrer"
            className="border-border bg-background/85 text-foreground hover:bg-accent flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
          >
            <IconBrandGithub className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};
