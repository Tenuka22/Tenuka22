import type { Project } from "@/data/projects";

/** The screenshot at the top of a spec page; morphs from the home page card. */
export const ProjectShot = ({ project }: { project: Project }) => (
  <img
    src={project.image}
    srcSet={`${project.image.replace(".webp", "-640.webp")} 640w, ${project.image} 1280w`}
    sizes="(min-width: 64rem) 58rem, 90vw"
    alt={`${project.title} home page`}
    width={1280}
    height={512}
    fetchPriority="high"
    decoding="async"
    style={{ viewTransitionName: `shot-${project.slug}` }}
    className="border-border aspect-[5/2] w-full rounded-2xl border object-cover object-top"
  />
);
