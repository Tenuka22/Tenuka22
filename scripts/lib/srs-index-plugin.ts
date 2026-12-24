import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import type { Plugin } from "vite";

import type { Srs, SrsSummary } from "../../src/data/srs.ts";

const MODULE_ID = "virtual:srs-index";
const RESOLVED_ID = `\0${MODULE_ID}`;
const SRS_DIR = path.join(import.meta.dirname, "..", "..", "src/data/srs");

/** Fails the build on broken references or private details in a public file. */
const assertValid = (srs: Srs, file: string) => {
  const problems: string[] = [];
  if (`${srs.slug}.json` !== file) {
    problems.push(`slug "${srs.slug}" does not match the file name`);
  }
  const userIds = new Set(srs.users.map((user) => user.id));
  for (const requirement of srs.requirements) {
    for (const id of requirement.users) {
      if (!userIds.has(id)) {
        problems.push(`"${requirement.title}" names unknown user "${id}"`);
      }
    }
    if (srs.private && requirement.source) {
      problems.push(`private project exposes source "${requirement.source}"`);
    }
  }
  if (srs.private && srs.repo) {
    problems.push("private project links its repo");
  }
  if (problems.length > 0) {
    throw new Error(`src/data/srs/${file}: ${problems.join("; ")}`);
  }
};

const readIndex = (): SrsSummary[] =>
  readdirSync(SRS_DIR)
    .map((file) => {
      const srs: Srs = JSON.parse(
        readFileSync(path.join(SRS_DIR, file), "utf-8")
      );
      assertValid(srs, file);
      return {
        slug: srs.slug,
        title: srs.title,
        summary: srs.summary,
        area: srs.area,
        private: srs.private,
        updated: srs.updated,
        stack: srs.stack,
      };
    })
    .toSorted(
      (a, b) =>
        b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title)
    );

/**
 * Serves `virtual:srs-index`: the summary fields of every SRS, so the home page
 * can list all projects without shipping the full documents.
 */
export const srsIndex = (): Plugin => ({
  name: "srs-index",
  resolveId: (id) => (id === MODULE_ID ? RESOLVED_ID : undefined),
  load(id) {
    if (id !== RESOLVED_ID) {
      return;
    }
    const index = readIndex();
    for (const { slug } of index) {
      this.addWatchFile(path.join(SRS_DIR, `${slug}.json`));
    }
    return `export const SRS_INDEX = ${JSON.stringify(index)};`;
  },
});
