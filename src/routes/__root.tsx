import fontUrl from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url";
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { ReactLenis } from "lenis/react";

import { NavFooter } from "@/components/navigation-footer";
import { SiteNav } from "@/components/site-nav";
import { THEME_SCRIPT } from "@/lib/theme";

import appCss from "../styles.css?url";

const RootDocument = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" suppressHydrationWarning>
    <head>
      <HeadContent />
    </head>
    <body>
      <a
        href="#main"
        className="bg-background text-foreground sr-only z-30 p-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div aria-hidden className="drift-grid" />
      <ReactLenis root options={{ duration: 0.9 }}>
        <SiteNav />
        {children}
        <NavFooter />
      </ReactLenis>
      <Scripts />
    </body>
  </html>
);

const NotFound = () => (
  <main
    id="main"
    className="mx-auto w-full max-w-5xl px-6 pt-36 pb-40 sm:px-12"
  >
    <h1 className="text-3xl font-medium tracking-tight">
      This page does not exist
    </h1>
    <p className="mt-4">
      <Link to="/" className="link">
        See all projects
      </Link>
    </p>
  </main>
);

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Tenuka Omaljith" },
      { name: "theme-color", content: "#0b0b0d" },
      { property: "og:type", content: "website" },
    ],
    links: [
      {
        rel: "preload",
        href: fontUrl,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      {
        rel: "alternate icon",
        href: "/favicon.ico",
        sizes: "64x64 48x48 32x32 16x16",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        sizes: "180x180",
      },
      { rel: "manifest", href: "/manifest.json" },
    ],
    scripts: [{ children: THEME_SCRIPT }],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
});
