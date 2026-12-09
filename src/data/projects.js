// All projects. To add one: add an object here and a 1200x750 screenshot in public/projects/.
// - featured: true  → big card at the top (keep it to 3)
// - hidden: true    → kept here but not shown on the site
// - type: 'fullstack' | 'frontend' → used by the filter chips
// - caseStudy: true → has a page at /projects/<slug> (content in caseStudies.js)
// The order of this array is the order on the page.

export const projects = [
  {
    slug: 'openaisle',
    title: 'OpenAisle',
    featured: true,
    caseStudy: true,
    type: 'fullstack',
    summary:
      'Accessible audio and tech store with URL-synced filters, a Redux cart, 3-step checkout, admin product management and image upload.',
    tech: ['React', 'Redux Toolkit', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
    image: '/projects/openaisle.webp',
    imageAlt: 'OpenAisle home page with a hero image and product categories',
    live: 'https://openaisle-client.vercel.app',
    code: 'https://github.com/Suprakas/OpenAisle-client',
  },
  {
    slug: 'relay',
    title: 'Relay',
    featured: true,
    caseStudy: true,
    type: 'fullstack',
    summary:
      'Real-time team chat with channels, private messages, typing indicators, live presence and reliable delivery across reconnects.',
    tech: ['React', 'Context + useReducer', 'Socket.io', 'Node.js', 'MongoDB'],
    image: '/projects/relay.webp',
    imageAlt: 'Relay chat screen with a channel list and a conversation',
    live: 'https://relay-chatapp.vercel.app',
    code: 'https://github.com/Suprakas/Relay',
  },
  {
    slug: 'formforge',
    title: 'FormForge',
    featured: true,
    caseStudy: true,
    type: 'frontend',
    summary:
      'Accessible UI kit written from scratch (Button, TextField, Modal, Tabs, Toast) and a form builder made from those components.',
    tech: ['React', 'CSS Modules', 'useReducer', 'Vitest'],
    image: '/projects/formforge.webp',
    imageAlt: 'FormForge form builder with a field list and live preview',
    live: 'https://form-forge-three.vercel.app',
    code: 'https://github.com/Suprakas/FormForge',
  },
  {
    slug: 'matchmycv',
    title: 'MatchMyCV',
    type: 'frontend',
    summary: 'Compares a resume with a job description and lists matched and missing keywords.',
    tech: ['React', 'Tailwind', 'Vitest'],
    image: '/projects/matchmycv.webp',
    imageAlt: 'MatchMyCV showing a match score with missing and matched keywords',
    live: 'https://matchmycv-jd.netlify.app',
    code: 'https://github.com/Suprakas/MatchMyCV',
  },
  {
    slug: 'wearlab',
    title: 'WearLab',
    type: 'frontend',
    summary: 'T-shirt customizer with a hand-drawn SVG preview, derived pricing and saved selections.',
    tech: ['React', 'CSS', 'SVG', 'Vitest'],
    image: '/projects/wearlab.webp',
    imageAlt: 'WearLab customizer with a blue T-shirt and a React print',
    live: 'https://wearlabx.netlify.app',
    code: 'https://github.com/Suprakas/wearlab',
  },
  {
    slug: 'slabwise',
    title: 'SlabWise',
    type: 'frontend',
    summary: 'Old vs new income-tax regime calculator. Tax logic lives in plain, unit-tested functions.',
    tech: ['React', 'Tailwind', 'Chart.js', 'Vitest'],
    image: '/projects/slabwise.webp',
    imageAlt: 'SlabWise showing savings with the new tax regime',
    live: 'https://slabwise.netlify.app',
    code: 'https://github.com/Suprakas/slabwise',
  },
  {
    slug: 'todo-planner',
    title: 'Weekly To-Do Planner',
    type: 'fullstack',
    summary:
      'Weekly planner I built while learning TypeScript and TanStack Query, with optimistic updates that roll back if a request fails.',
    tech: ['React', 'TypeScript', 'TanStack Query', 'Express', 'MongoDB'],
    image: '/projects/todo-planner.webp',
    imageAlt: "Weekly To-Do Planner showing this week's tasks and progress",
    live: 'https://todo-weekly-planner.netlify.app',
    code: 'https://github.com/Suprakas/todo-app',
  },
  {
    slug: 'renderlab',
    title: 'RenderLab',
    type: 'frontend',
    summary:
      'Five interactive demos of React and JavaScript ideas: re-renders, state management, debounce vs throttle, promises and virtualisation.',
    tech: ['React', 'React Router', 'Redux Toolkit', 'Zustand', 'CSS Modules'],
    image: '/projects/renderlab.webp',
    imageAlt: 'RenderLab home page listing its interactive React demos',
    live: 'https://renderlab.suprakashballav1997.workers.dev',
    code: 'https://github.com/Suprakas/RenderLab',
  },
  {
    slug: 'rxverify',
    title: 'RxVerify',
    type: 'fullstack',
    summary:
      'Prescription upload and pharmacist review workflow with an AI cross-check, live status updates and an audit trail.',
    tech: ['React', 'Redux Toolkit', 'React Hook Form', 'Socket.io', 'Node.js', 'MongoDB'],
    image: '/projects/rxverify.webp',
    imageAlt: 'RxVerify pharmacist review screen comparing a prescription with the order',
    live: 'https://rxverify-prod.netlify.app',
    code: 'https://github.com/Suprakas/RxVerify',
  },
];

export const PROJECT_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'fullstack', label: 'Full stack' },
  { value: 'frontend', label: 'Frontend' },
];
