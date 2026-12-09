import { useEffect, useState } from 'react';

// Returns the id of the section currently in view, so the header can highlight its link.
// Uses IntersectionObserver: no scroll listeners, so it stays cheap.
export const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);
  const key = ids.join(',');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      // A section counts as "current" when it crosses the upper-middle of the screen
      { rootMargin: '-35% 0px -60% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return active;
};
