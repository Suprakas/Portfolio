// Case-study pages, keyed by project slug. Each one follows the same structure:
// intro → features → how it works → a hard problem → testing → what I'd improve.
// Keep the wording in your own voice: these double as your interview answers.

export const caseStudies = {
  openaisle: {
    intro:
      'OpenAisle is an accessibility-first store for headphones, speakers and assistive tech. I rebuilt an earlier, half-finished e-commerce project properly, to practise the things real shops need: shareable filters, a cart that survives a refresh, a multi-step checkout, roles and an admin area.',
    facts: [
      { label: 'Type', value: 'Personal project, full stack' },
      { label: 'Frontend', value: 'React 19, Redux Toolkit, React Router, Tailwind v4' },
      { label: 'Backend', value: 'Node.js, Express 5, MongoDB, Zod, JWT' },
      { label: 'Hosting', value: 'Vercel, Render, MongoDB Atlas, Cloudinary' },
    ],
    features: [
      'Search, category, brand, price and rating filters kept in the URL, so a filtered page can be shared and the Back button works',
      'Cart in Redux Toolkit with memoised selectors, saved to localStorage, with promo codes',
      'Checkout in three steps (shipping, payment, review) with validation on each step',
      'Account pages for orders, saved addresses and accessibility settings',
      'Admin-only product management with image upload to Cloudinary',
      'High-contrast mode, larger text and reduced motion, remembered per user',
    ],
    howItWorks: {
      text: 'I used a different kind of state for each job, because each one has different needs:',
      points: [
        {
          title: 'Cart → Redux Toolkit',
          body: 'Global, changed from many places and saved to localStorage. Selectors compute totals so components never store derived numbers.',
        },
        {
          title: 'Auth and accessibility → Context',
          body: 'Needed everywhere but changes rarely, so a provider is enough.',
        },
        {
          title: 'Checkout → useReducer',
          body: 'Several fields and steps that change together. A reducer keeps every transition in one tested function.',
        },
        {
          title: 'Filters → the URL',
          body: 'The search params are the single source of truth, so links are shareable and refresh-safe.',
        },
      ],
    },
    problem: {
      title: 'Keeping prices and stock honest',
      body: [
        'A cart lives in the browser, so anyone can change the prices in it. If the server trusted those numbers, a customer could pay ₹1 for headphones.',
        'The client sends only product ids and quantities. The server reloads every product from MongoDB, recalculates the totals and the promo discount itself, then reserves stock with an update that only succeeds while enough stock is left. If any item fails, the items already reserved are put back. The order stores a snapshot of titles and prices, so later price changes never rewrite old orders.',
      ],
    },
    quality: [
      '43 tests: Vitest and React Testing Library on the client (cart slice, checkout reducer, components), Supertest on the API (auth guards, permissions, pricing, uploads)',
      'GitHub Actions runs lint, tests and a production build on every push',
      'Accessibility built in: skip link, focus moved to each new page, focus-trapped dialogs and live regions for cart updates',
    ],
    next: [
      'Move tokens into httpOnly cookies with refresh-token rotation',
      'Add Playwright end-to-end tests for checkout',
      'Migrate to TypeScript, starting with the data layer',
    ],
  },

  relay: {
    intro:
      'Relay is a real-time team chat: public channels, private messages, typing indicators, presence and emoji reactions. I built it to understand event-driven UI properly, where data arrives at any moment and the screen has to stay correct.',
    facts: [
      { label: 'Type', value: 'Personal project, full stack' },
      { label: 'Frontend', value: 'React 19, React Router, Context API + useReducer, plain CSS' },
      { label: 'Backend', value: 'Node.js, Express 5, Socket.io 4, MongoDB, Zod, JWT' },
      { label: 'Hosting', value: 'Vercel (client), Render (API and WebSocket server)' },
    ],
    features: [
      'Channels and one-to-one chats, with join and leave notices',
      'Messages, reactions and new chats arrive instantly in every open tab',
      '"Priya is typing…" with throttled events that expire if a stop event is lost',
      'Online status and last seen, correct across several tabs per user',
      'Unread counts, five colour themes and a responsive two-pane layout',
    ],
    howItWorks: {
      text: 'All chat data lives in one reducer, and socket events become reducer actions:',
      points: [
        {
          title: 'One useReducer for chat state',
          body: 'Channels, messages, unread counts and presence change together, so one reducer keeps every update in one place.',
        },
        {
          title: 'Separate state and dispatch contexts',
          body: 'Components that only send actions (like the message box) do not re-render on every incoming message.',
        },
        {
          title: 'useSocketEvent hook',
          body: 'Subscribes once per event, always calls the latest handler and removes the listener on unmount.',
        },
        {
          title: 'Rooms on the server',
          body: 'One room per chat and one per user, so a message reaches every member and every tab of the same user.',
        },
      ],
    },
    problem: {
      title: 'No duplicate or lost messages',
      body: [
        'Real-time apps duplicate messages easily. In development React StrictMode runs effects twice, so a listener that is never removed gets added again, and each copy adds the same message. Resending after a dropped connection can also create a second copy on the server.',
        'I moved every listener into a hook that cleans up on unmount and reads the latest handler from a ref, so there is only ever one listener per event. Each message gets a client id: it shows as "sending", waits for the server acknowledgement with a timeout and offers Retry if it fails. On the server a unique index on sender and client id turns a resend into a no-op, and after a reconnect the app reloads missed messages and resends anything pending.',
      ],
    },
    quality: [
      'Client tests (Jest + React Testing Library) for the reducer, hooks, auth form and route guards',
      'Server tests with Supertest and real Socket.io integration tests against an in-memory MongoDB',
      'Zod validation on every socket event, the same as on REST routes, plus rate limiting on sending messages',
    ],
    next: [
      'A Redis adapter so presence and rooms work across several server instances',
      'Message pagination ("load older"), editing and deleting',
      'Image attachments and per-message read receipts',
    ],
  },

  formforge: {
    intro:
      'FormForge is a small UI kit written from scratch, with no UI library, plus a form builder built from those same components. I wanted to learn how good components are designed: clear props, sensible defaults and accessibility built in.',
    facts: [
      { label: 'Type', value: 'Personal project, frontend' },
      { label: 'Stack', value: 'React 19, CSS Modules, Vite' },
      { label: 'Tests', value: 'Vitest + React Testing Library' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    features: [
      'Add text, email, number and dropdown fields, edit their labels and rules, reorder or delete them',
      'Live preview is a real working form with required, email and number-range validation',
      'On a failed submit, focus jumps to the first invalid field and a toast says how many to fix',
      'Export the form as JSON. The form is saved in the browser and survives a refresh',
      'A gallery of the five components with their keyboard behaviour',
    ],
    howItWorks: {
      text: 'The builder is a reducer, and every component owns its accessibility:',
      points: [
        {
          title: 'fieldsReducer',
          body: 'Add, update, move and remove are actions on one array of fields, so every change is predictable and easy to test.',
        },
        {
          title: 'useStoredReducer',
          body: 'A small hook that wraps useReducer and saves the state to localStorage.',
        },
        {
          title: 'TextField',
          body: 'Connects its label, hint and error with for, aria-invalid and aria-describedby.',
        },
        {
          title: 'CSS Modules',
          body: 'Class names are scoped per component, so styles never leak, with no runtime cost.',
        },
      ],
    },
    problem: {
      title: 'A modal and tabs that work without a mouse',
      body: [
        'A modal that only works with a mouse traps keyboard and screen-reader users: focus wanders behind it and Escape does nothing.',
        'The Modal renders in a portal with role="dialog", traps Tab inside it, closes on Escape or a backdrop click and returns focus to the button that opened it. The Tabs follow the WAI-ARIA pattern: only the active tab is in the Tab order, and the arrow, Home and End keys move between tabs. Both behaviours are covered by keyboard tests.',
      ],
    },
    quality: [
      '8 tests: validation rules, the fields reducer, and keyboard behaviour for Modal and Tabs',
      'Buttons default to type="button" so they never submit a form by accident',
      'Toast uses an aria-live region and cleans up its timers',
    ],
    next: [
      'Multi-step forms and repeatable sections',
      'More field types (checkbox, date, radio group)',
      'Turn it into a resume builder that reuses these components',
    ],
  },
};
