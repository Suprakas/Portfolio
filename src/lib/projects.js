import { projects as allProjects } from '@/data/projects';

// Small pure helpers, so components never filter the raw data themselves (and tests can check them).

export const visibleProjects = (projects = allProjects) => projects.filter((p) => !p.hidden);

export const featuredProjects = (projects = allProjects) =>
  visibleProjects(projects).filter((p) => p.featured);

export const moreProjects = (filter = 'all', projects = allProjects) =>
  visibleProjects(projects).filter((p) => !p.featured && (filter === 'all' || p.type === filter));

export const findProject = (slug, projects = allProjects) =>
  visibleProjects(projects).find((p) => p.slug === slug && p.caseStudy) ?? null;

// Previous and next case study, wrapping around, for the links at the bottom of a case study
export const neighbours = (slug, projects = allProjects) => {
  const list = visibleProjects(projects).filter((p) => p.caseStudy);
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
};

export const isValidFilter = (value, filters) => filters.some((f) => f.value === value);
