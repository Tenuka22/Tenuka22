import type { Project } from "@/data/projects";

export const ProjectShot = ({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) => (
  <img
    src={project.image}
    srcSet={`${project.image.replace(".webp", "-640.webp")} 640w, ${project.image} 1280w`}
    sizes={sizes}
    alt={`${project.title} home page`}
    width={1280}
    height={512}
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : "auto"}
    decoding="async"
    style={{ viewTransitionName: `shot-${project.slug}` }}
    className="border-line aspect-[5/2] w-full rounded-md border object-cover object-top"
  />
);
