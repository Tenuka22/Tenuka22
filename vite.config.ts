import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

import { srsIndex } from "./scripts/lib/srs-index-plugin.ts";

const config = defineConfig({
  server: {
    port: 4001,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    srsIndex(),
    tailwindcss(),
    // Every page is static: the crawler follows the project links from "/", so
    // the CDN serves plain HTML and no request waits on a server function.
    tanstackStart({
      // The crawler lists in-page nav links as pages; keep them out of the sitemap.
      pages: ["home", "about", "projects", "index", "skills", "contact"].map(
        (hash) => ({
          path: `/#${hash}`,
          sitemap: { exclude: true },
        })
      ),
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // The crawler's local server drops connections when flooded.
        concurrency: 2,
        retryCount: 3,
        retryDelay: 500,
        filter: ({ path }) => !path.includes("#"),
      },
      sitemap: { enabled: true, host: "https://tenu22.dev" },
    }),
    nitro(),
    viteReact(),
  ],
});

export default config;
