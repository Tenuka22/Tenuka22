/** Writes `public/llms.txt`, the plain-text map of this site for AI tools, from the project list. Runs before every build. */
import { writeFile } from "node:fs/promises";

import { PROJECTS } from "../src/data/projects";
import { SITE_URL } from "../src/lib/site";

const projects = PROJECTS.map(
  (project) =>
    `- [${project.title}](${SITE_URL}/work/${project.slug}): ${project.description}${project.url ? ` Live at ${project.url}` : ""}`
);

await writeFile(
  new URL("../public/llms.txt", import.meta.url),
  `# Tenuka Omaljith

> Website developer and systems engineer in Sri Lanka. Portfolio with an interactive spec for every project.

- Site: ${SITE_URL}
- GitHub: https://github.com/Tenuka22

## Projects

${projects.join("\n")}
`
);
