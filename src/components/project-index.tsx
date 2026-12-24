import { Link } from "@tanstack/react-router";
import { useDeferredValue, useState } from "react";
import { SRS_INDEX } from "virtual:srs-index";

import { Choice } from "@/components/choice";
import { AREAS } from "@/data/srs";
import type { Area, SrsSummary } from "@/data/srs";
import { formatMonth } from "@/lib/site";

const MIN_PROJECTS_PER_TOOL = 3;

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
  <li className="border-line border-t">
    <Link
      to="/work/$slug"
      params={{ slug: srs.slug }}
      className="group hover:bg-wash -mx-3 grid gap-x-8 gap-y-1 rounded-md px-3 py-5 md:grid-cols-[14rem_1fr_12rem]"
    >
      <h3 className="text-lg font-bold underline-offset-4 group-hover:underline">
        {srs.title}
      </h3>
      <p className="leading-relaxed">{srs.summary}</p>
      <p className="text-soft text-[0.9375rem] leading-relaxed">
        {srs.stack.slice(0, 3).join(", ")}
        <br />
        {formatMonth(srs.updated)}
        {srs.private ? ", private code" : null}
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
    <section id="index" className="border-line border-t">
      <div className="shell py-20 lg:py-28">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          All {SRS_INDEX.length} projects
        </h2>
        <p className="text-soft mt-4 max-w-[60ch] text-lg leading-relaxed">
          Client work, open source, experiments and small scripts. Open one to
          read its spec.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_16rem]">
          <label className="font-medium">
            Search projects
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="border-line bg-page hover:border-ink mt-1.5 block h-12 w-full rounded-md border px-3.5 font-normal"
            />
          </label>
          <label className="font-medium">
            Built with
            <select
              value={tool}
              onChange={(event) => setTool(event.target.value)}
              className="border-line bg-page hover:border-ink mt-1.5 block h-12 w-full rounded-md border px-3 font-normal"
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

        <fieldset className="mt-4 flex flex-wrap gap-2">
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

        <p aria-live="polite" className="text-soft mt-8 mb-4">
          Showing {results.length} of {SRS_INDEX.length}
        </p>
        <ul className="border-line border-b">
          {results.map((srs) => (
            <Row key={srs.slug} srs={srs} />
          ))}
        </ul>
        {results.length === 0 ? (
          <p className="py-8 text-lg">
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
