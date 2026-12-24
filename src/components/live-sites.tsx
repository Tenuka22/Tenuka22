import { Link } from "@tanstack/react-router";

import { ProjectShot } from "@/components/project-shot";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

/** One full-width site, then two rows of two, repeated. */
const WIDE_EVERY = 5;

export const LiveSites = () => (
  <section id="projects">
    <div className="shell py-20 lg:py-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Sites that are live now
      </h2>
      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {PROJECTS.map((project, index) => {
          const isWide = index % WIDE_EVERY === 0;
          return (
            <li key={project.slug} className={cn(isWide && "md:col-span-2")}>
              <Link
                to="/work/$slug"
                params={{ slug: project.slug }}
                className="group block"
              >
                <ProjectShot
                  project={project}
                  sizes={
                    isWide
                      ? "(min-width: 76rem) 70rem, 92vw"
                      : "(min-width: 76rem) 34rem, (min-width: 48rem) 45vw, 92vw"
                  }
                />
                <h3
                  className={cn(
                    "mt-5 font-bold tracking-tight underline-offset-4 group-hover:underline",
                    isWide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                  )}
                >
                  {project.title}
                </h3>
                <p className="text-soft mt-1.5 text-base sm:text-lg">
                  {project.tagline}
                </p>
              </Link>
              <p className="mt-1 flex gap-6 font-medium">
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  aria-label={`Read the ${project.title} spec`}
                  className="link flex min-h-11 items-center"
                >
                  Read the spec
                </Link>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit the ${project.title} site`}
                  className="link flex min-h-11 items-center"
                >
                  Visit the site
                </a>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
