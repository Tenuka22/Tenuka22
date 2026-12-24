import { Link } from "@tanstack/react-router";

import { toggleTheme } from "@/lib/theme";

const NAV_LINKS = [
  { hash: "projects", label: "Live sites" },
  { hash: "index", label: "All projects" },
  { hash: "about", label: "About" },
  { hash: "contact", label: "Contact" },
] as const;

export const SiteHeader = () => (
  <header className="bg-marker text-on-marker">
    <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4">
      <Link to="/" className="flex min-h-11 items-center text-lg font-bold">
        Tenuka Omaljith
      </Link>
      <nav
        aria-label="Main"
        className="-mx-2 flex flex-wrap items-center text-[0.9375rem] font-medium"
      >
        {NAV_LINKS.map(({ hash, label }) => (
          <Link
            key={hash}
            to="/"
            hash={hash}
            className="flex min-h-11 items-center px-2 underline-offset-4 hover:underline sm:px-3"
          >
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          className="min-h-11 px-2 underline-offset-4 hover:underline sm:px-3"
        >
          <span className="dark:hidden">Dark mode</span>
          <span className="hidden dark:inline">Light mode</span>
        </button>
      </nav>
    </div>
  </header>
);
