import { Link } from "@tanstack/react-router";
import { useDeferredValue, useState } from "react";
import { SRS_INDEX } from "virtual:srs-index";

import { Choice } from "@/components/choice";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { AREAS } from "@/data/srs";
import type { Area, SrsSummary } from "@/data/srs";
import { formatMonth } from "@/lib/site";

const MIN_PROJECTS_PER_TOOL = 3;
const FIELD_CLASS =
  "border-border bg-background/85 mt-1.5 block h-11 w-full rounded-full border px-4 text-sm font-normal";

const countBy = (values: string[]) => {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
};

const AREA_COUNTS = countBy(SRS_INDEX.map((srs) => srs.area));
const AREA_KEYS = (Object.keys(AREAS) as Area[]).filter((area) =>
  AREA_COUNTS.has(area)
);
const TOOLS = [...countBy(SRS_INDEX.flatMap((srs) => srs.stack))]
  .filter(([, count]) => count >= MIN_PROJECTS_PER_TOOL)
  .toSorted((a, b) => b[1] - a[1]);

const matches = (
  srs: SrsSummary,
  query: string,
  area: Area | null,
  tool: string
) =>
  (!area || srs.area === area) &&
  (!tool || srs.stack.includes(tool)) &&
  `${srs.title} ${srs.summary} ${srs.stack.join(" ")}`
    .toLowerCase()
    .includes(query.trim().toLowerCase());

const Row = ({ srs }: { srs: SrsSummary }) => (
  <li>
    <Link
      to="/work/$slug"
      params={{ slug: srs.slug }}
      className="group hover:bg-accent grid gap-x-6 gap-y-1 px-5 py-4 transition-colors sm:px-6 md:grid-cols-[13rem_1fr_9.5rem]"
    >
      <h3 className="text-foreground text-sm font-medium transition-transform duration-300 group-hover:translate-x-1">
        {srs.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {srs.summary}
      </p>
      <p className="text-muted-foreground text-xs leading-relaxed">
        {srs.stack.slice(0, 2).join(", ")}
        <br />
        {formatMonth(srs.updated)}
        {srs.private ? ", private" : null}
      </p>
    </Link>
  </li>
);

export const ProjectIndex = () => {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<Area | null>(null);
  const [tool, setTool] = useState("");
  const deferredQuery = useDeferredValue(query);

  const results = SRS_INDEX.filter((srs) =>
    matches(srs, deferredQuery, area, tool)
  );
  const reset = () => {
    setQuery("");
    setArea(null);
    setTool("");
  };

  return (
    <section
      id="index"
      className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-24 sm:px-12"
    >
      <SectionHeading
        eyebrow="Specs"
        title={`All ${SRS_INDEX.length} projects`}
        description="Client work, open source and experiments. Each one opens a small interactive SRS: who it is for, what it had to do and how I built it."
      />

      <Reveal className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-[1fr_15rem]">
          <label className="text-xs font-medium">
            Search projects
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className={FIELD_CLASS}
            />
          </label>
          <label className="text-xs font-medium">
            Built with
            <select
              value={tool}
              onChange={(event) => setTool(event.target.value)}
              className={FIELD_CLASS}
            >
              <option value="">Anything</option>
              {TOOLS.map(([name, count]) => (
                <option key={name} value={name}>
                  {name} ({count})
                </option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Kind of project</legend>
          {AREA_KEYS.map((key) => (
            <Choice
              key={key}
              isOn={area === key}
              onClick={() => setArea(area === key ? null : key)}
            >
              {AREAS[key]} ({AREA_COUNTS.get(key)})
            </Choice>
          ))}
        </fieldset>

        <p aria-live="polite" className="text-muted-foreground text-xs">
          Showing {results.length} of {SRS_INDEX.length}
        </p>
      </Reveal>

      <div className="border-border bg-background/85 overflow-hidden rounded-3xl border">
        <ul className="divide-border divide-y">
          {results.map((srs) => (
            <Row key={srs.slug} srs={srs} />
          ))}
        </ul>
        {results.length === 0 ? (
          <p className="p-6 text-sm">
            No project matches that.{" "}
            <button type="button" onClick={reset} className="link font-medium">
              Clear the filters
            </button>
          </p>
        ) : null}
      </div>
    </section>
  );
};
