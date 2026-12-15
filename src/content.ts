/* The Baseline catalogue.
 *
 * One source of truth for every product, tool and experiment we publish.
 * The index, the work page and each project page all read from here.
 */

export type ProjectKind = "Product" | "Tool" | "Experiment";

export type Project = {
  slug: string;
  order: number;
  name: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
  repo?: string;
  tags: string[];
  kind: ProjectKind;
  status: string;
  /** On the front index. The rest stay in the archive at /work. */
  featured?: boolean;
};

export const projects: Project[] = [];

export const featuredProjects: Project[] = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}

export function formatIndex(order: number): string {
  return String(order).padStart(2, "0");
}

