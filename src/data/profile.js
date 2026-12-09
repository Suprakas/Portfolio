// Everything about you lives here. Change text in this file, not in the components.

// 'internal' = the version for the internal role move (no work-experience section).
// 'external' = shows the experience section and the external CV. Switch later with one edit.
export const MODE = 'internal';

export const profile = {
  name: 'Suprakash Ballav',
  shortName: 'Suprakash',
  role: 'Frontend developer',
  location: 'Kolkata',
  tagline: 'I build accessible, well-tested React apps, from reusable components to full-stack products.',
  email: 'suprakashballav1997@gmail.com',
  github: 'https://github.com/Suprakas',
  // Replace public/cv/Suprakash-Ballav-CV.pdf with your latest CV (keep the same file name)
  cvUrl: '/cv/Suprakash-Ballav-CV.pdf',
  photo: '/images/suprakash.webp',
  photoAlt: 'Portrait of Suprakash Ballav',
  portfolioRepo: 'https://github.com/Suprakas/portfolio',
};

// Short paragraphs, shown in the About section
export const about = [
  'I started my career at Accenture in infrastructure: Windows Server, VMware and Hyper-V, production support and incident resolution. That work taught me to debug calmly, follow a problem to its root cause and care about what happens after code ships.',
  'Along the way I moved towards building the software myself. I learn by shipping: e-commerce, real-time chat, a component library and smaller tools, each built, tested and deployed end to end.',
  'What I focus on now: accessible interfaces, clear state management, and tests and CI that keep apps reliable. I am currently strengthening TypeScript and TanStack Query, and I am looking for a frontend role where I can build user-facing features with a team.',
];

// Shown only when MODE is 'external'. Fill in before switching.
export const experience = [];
