import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projects, PROJECT_FILTERS } from '@/data/projects';
import { caseStudies } from '@/data/caseStudies';
import {
  featuredProjects,
  findProject,
  isValidFilter,
  moreProjects,
  neighbours,
  visibleProjects,
} from './projects';

const sample = [
  { slug: 'a', featured: true, caseStudy: true, type: 'fullstack' },
  { slug: 'b', featured: true, caseStudy: true, type: 'frontend' },
  { slug: 'c', type: 'frontend' },
  { slug: 'd', type: 'fullstack' },
  { slug: 'e', type: 'frontend', hidden: true, caseStudy: true },
];

describe('project helpers', () => {
  it('never returns hidden projects', () => {
    expect(visibleProjects(sample).map((p) => p.slug)).toEqual(['a', 'b', 'c', 'd']);
    expect(findProject('e', sample)).toBeNull();
  });

  it('splits featured from the rest and filters by type', () => {
    expect(featuredProjects(sample).map((p) => p.slug)).toEqual(['a', 'b']);
    expect(moreProjects('all', sample).map((p) => p.slug)).toEqual(['c', 'd']);
    expect(moreProjects('frontend', sample).map((p) => p.slug)).toEqual(['c']);
  });

  it('finds only projects that have a case study', () => {
    expect(findProject('a', sample)?.slug).toBe('a');
    expect(findProject('c', sample)).toBeNull();
    expect(findProject('missing', sample)).toBeNull();
  });

  it('links case studies in a loop', () => {
    expect(neighbours('a', sample)).toEqual({ prev: sample[1], next: sample[1] });
    expect(neighbours('c', sample)).toEqual({ prev: null, next: null });
  });

  it('accepts only known filter values', () => {
    expect(isValidFilter('frontend', PROJECT_FILTERS)).toBe(true);
    expect(isValidFilter('backend', PROJECT_FILTERS)).toBe(false);
    expect(isValidFilter(null, PROJECT_FILTERS)).toBe(false);
  });
});

// Catches mistakes when you add or edit a project in the data files
describe('project data', () => {
  it('has unique slugs and a valid type for every project', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    projects.forEach((p) => expect(['fullstack', 'frontend']).toContain(p.type));
  });

  it('has a case study for every project that links to one', () => {
    projects.filter((p) => p.caseStudy).forEach((p) => expect(caseStudies[p.slug]).toBeDefined());
  });

  it('has a screenshot file and alt text for every image it names', () => {
    projects
      .filter((p) => p.image)
      .forEach((p) => {
        expect(existsSync(`public${p.image}`)).toBe(true);
        expect(p.imageAlt).not.toBe('');
      });
  });
});
