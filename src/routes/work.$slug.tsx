import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { ProjectShot } from "@/components/project-shot";
import { SrsFlow } from "@/components/srs-flow";
import { SrsRequirements } from "@/components/srs-requirements";
import { PROJECTS } from "@/data/projects";
import { loadSrs } from "@/data/srs";
import type { Srs } from "@/data/srs";
import { formatMonth, pageHead } from "@/lib/site";

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="border-line grid gap-x-16 gap-y-6 border-t py-12 md:grid-cols-[1fr_2.4fr] lg:py-16">
    <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
    <div>{children}</div>
  </section>
);

const Fact = ({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) => (
  <div className="min-w-0">
    <dt className="text-sm">{term}</dt>
    <dd className="mt-0.5 font-semibold wrap-anywhere">{children}</dd>
  </div>
);

const Masthead = ({ srs }: { srs: Srs }) => {
  const started = formatMonth(srs.started);
  const updated = formatMonth(srs.updated);

  return (
    <div className="bg-marker text-on-marker">
      <div className="shell pt-8 pb-12 lg:pt-14 lg:pb-16">
        <h1 className="max-w-[18ch] text-[clamp(2.5rem,6.4vw,5rem)] leading-none font-extrabold tracking-[-0.03em] break-words">
          {srs.title}
        </h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed sm:text-xl">
          {srs.summary}
        </p>
        <dl className="mt-9 grid grid-cols-2 gap-x-10 gap-y-5 md:flex md:flex-wrap">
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
                Read it on GitHub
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
      </div>
    </div>
  );
};

const SrsPage = () => {
  const srs = Route.useLoaderData();
  const project = PROJECTS.find(({ slug }) => slug === srs.slug);

  return (
    <main id="main">
      <Masthead srs={srs} />
      <div className="shell pb-16">
        {project ? (
          <div className="py-10 lg:py-14">
            <ProjectShot
              project={project}
              sizes="(min-width: 76rem) 70rem, 92vw"
              priority
            />
          </div>
        ) : null}

        <div className={project ? undefined : "-mt-px"}>
          <Section title="Why it exists">
            <div className="max-w-[64ch] space-y-5 text-lg leading-relaxed">
              <p>{srs.problem}</p>
              {project ? <p>{project.story}</p> : null}
            </div>
          </Section>

          {/* Keyed so a role picked on one project never leaks into the next. */}
          <SrsRequirements key={`requirements-${srs.slug}`} srs={srs} />

          {srs.flow.length > 0 ? (
            <Section title="How one job runs through it">
              <SrsFlow key={`flow-${srs.slug}`} steps={srs.flow} />
            </Section>
          ) : null}

          {srs.quality.length > 0 ? (
            <Section title="Quality rules">
              <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {srs.quality.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-bold">{title}</dt>
                    <dd className="mt-1 leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          ) : null}

          <Section title="What I did">
            <p className="max-w-[64ch] text-lg leading-relaxed">
              {srs.contribution}
            </p>
            <p className="text-soft mt-4 leading-relaxed">
              Built with {srs.stack.join(", ")}.
            </p>
          </Section>

          {srs.limits.length > 0 ? (
            <Section title="Known limits">
              <ul className="max-w-[64ch] list-disc space-y-3 pl-5 leading-relaxed">
                {srs.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>

        <p className="border-line border-t pt-10 text-lg font-semibold">
          <Link to="/" hash="index" className="link">
            Back to all projects
          </Link>
        </p>
      </div>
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
        })
      : {},
  component: SrsPage,
});
