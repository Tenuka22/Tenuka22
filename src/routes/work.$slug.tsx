import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { ProjectShot } from "@/components/project-shot";
import { SrsCard } from "@/components/srs-card";
import { SrsFlow } from "@/components/srs-flow";
import { SrsRequirements } from "@/components/srs-requirements";
import { PROJECTS } from "@/data/projects";
import { AREAS, loadSrs } from "@/data/srs";
import type { Srs } from "@/data/srs";
import { AUTHOR, formatMonth, pageHead, SITE_URL } from "@/lib/site";

const Fact = ({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) => (
  <div className="border-border bg-background/85 min-w-0 rounded-2xl border px-4 py-3">
    <dt className="text-muted-foreground text-xs">{term}</dt>
    <dd className="mt-1 text-sm font-medium wrap-anywhere">{children}</dd>
  </div>
);

const Intro = ({ srs }: { srs: Srs }) => {
  const started = formatMonth(srs.started);
  const updated = formatMonth(srs.updated);

  return (
    <Reveal className="flex flex-col gap-5">
      <p className="text-muted-foreground flex items-center gap-2 text-sm">
        <Link to="/" hash="index" className="link">
          All projects
        </Link>
        <span aria-hidden>/</span>
        {AREAS[srs.area]}
      </p>
      <h1 className="text-3xl leading-tight font-medium tracking-[-0.06em] wrap-break-word sm:text-5xl">
        {srs.title}
      </h1>
      <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
        {srs.summary}
      </p>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Fact term="Worked on">
          {started === updated ? started : `${started} to ${updated}`}
        </Fact>
        <Fact term="My commits">{srs.commits}</Fact>
        <Fact term="Code">
          {srs.repo ? (
            <a
              href={srs.repo}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              GitHub
            </a>
          ) : (
            "Private"
          )}
        </Fact>
        {srs.live ? (
          <Fact term="Site">
            <a
              href={srs.live}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              {new URL(srs.live).hostname}
            </a>
          </Fact>
        ) : null}
      </dl>
    </Reveal>
  );
};

const SrsPage = () => {
  const srs = Route.useLoaderData();
  const project = PROJECTS.find(({ slug }) => slug === srs.slug);

  return (
    <main
      id="main"
      className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 pt-32 pb-40 sm:px-12"
    >
      <Intro key={`intro-${srs.slug}`} srs={srs} />

      {project ? (
        <TiltCard className="my-2 shadow-lg" max={5}>
          <ProjectShot project={project} />
        </TiltCard>
      ) : null}

      <SrsCard title="Why it exists">
        <div className="text-muted-foreground max-w-3xl space-y-4">
          <p className="text-foreground">{srs.problem}</p>
          {project ? <p>{project.story}</p> : null}
        </div>
      </SrsCard>

      {/* Keyed so a role picked on one project never leaks into the next. */}
      <SrsRequirements key={`requirements-${srs.slug}`} srs={srs} />

      {srs.flow.length > 0 ? (
        <SrsCard title="How one job runs through it">
          <SrsFlow key={`flow-${srs.slug}`} steps={srs.flow} />
        </SrsCard>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <SrsCard title="What I did">
          <p className="text-muted-foreground">{srs.contribution}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {srs.stack.map((tool) => (
              <li
                key={tool}
                className="border-border text-muted-foreground rounded-full border px-2.5 py-1 text-xs"
              >
                {tool}
              </li>
            ))}
          </ul>
        </SrsCard>

        {srs.quality.length > 0 ? (
          <SrsCard title="Quality rules">
            <dl className="space-y-4">
              {srs.quality.map(({ title, text }) => (
                <div key={title}>
                  <dt className="text-sm font-medium">{title}</dt>
                  <dd className="text-muted-foreground mt-0.5 text-sm">
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
          </SrsCard>
        ) : null}
      </div>

      {srs.limits.length > 0 ? (
        <SrsCard title="Known limits">
          <ul className="text-muted-foreground max-w-3xl list-disc space-y-2 pl-5">
            {srs.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </SrsCard>
      ) : null}

      <p className="pt-4 text-sm">
        <Link to="/" hash="index" className="link font-medium">
          Back to all projects
        </Link>
      </p>
    </main>
  );
};

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => {
    const srs = await loadSrs(params.slug);
    if (!srs) {
      throw notFound();
    }
    return srs;
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead({
          title: `${loaderData.title}: what it does and how it was built`,
          description: loaderData.summary,
          path: `/work/${params.slug}`,
          jsonLd: {
            "@type": "CreativeWork",
            name: loaderData.title,
            description: loaderData.summary,
            url: loaderData.live ?? `${SITE_URL}/work/${params.slug}`,
            author: AUTHOR,
          },
        })
      : {},
  component: SrsPage,
});
