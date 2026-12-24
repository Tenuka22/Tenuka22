export const AREAS = {
  commerce: "Shops",
  education: "Schools and learning",
  hospitality: "Hospitality",
  web: "Web apps",
  tools: "Developer tools",
  systems: "Systems",
  ai: "Machine learning",
} as const;

export type Area = keyof typeof AREAS;

export interface SrsUser {
  id: string;
  name: string;
  goal: string;
}

export interface SrsRequirement {
  title: string;
  text: string;
  /** How the code meets the requirement. */
  how: string;
  /** Ids from `Srs.users`. */
  users: string[];
  status: "built" | "partial";
  /** Path inside the public repo; always null for private projects. */
  source: string | null;
}

export interface Srs {
  slug: string;
  title: string;
  summary: string;
  area: Area;
  private: boolean;
  repo: string | null;
  live: string | null;
  /** YYYY-MM */
  started: string;
  /** YYYY-MM */
  updated: string;
  commits: number;
  problem: string;
  contribution: string;
  users: SrsUser[];
  requirements: SrsRequirement[];
  quality: { title: string; text: string }[];
  flow: { title: string; text: string }[];
  stack: string[];
  limits: string[];
}

/** The slice of each SRS the home page needs. */
export type SrsSummary = Pick<
  Srs,
  "slug" | "title" | "summary" | "area" | "private" | "updated" | "stack"
>;

const modules = import.meta.glob<Srs>("./srs/*.json", { import: "default" });

/** Loads one SRS as its own chunk; undefined when the slug is unknown. */
export const loadSrs = async (slug: string): Promise<Srs | undefined> => {
  const load = modules[`./srs/${slug}.json`];
  return await load?.();
};
