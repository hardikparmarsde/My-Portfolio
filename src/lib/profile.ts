export type ProjectLinks = { live?: string; source?: string; caseStudy?: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string; // longer paragraph
  subdescription?: string; // optional second paragraph
  tech: string[];
  highlights?: string; // measured numbers etc
  links: ProjectLinks;
  date: string; // "Dec 2026"
  images?: string[];
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // "07 Dec 2026"
  readTime: string; // "6 min"
};

export type ExperienceEntry = {
  role: string;
  company: string;
  location?: string;
  period: string;
  body: string;
};

export type FocusArea = { kicker: string; title: string; body: string };

export type Profile = {
  name: string;
  title: string;
  email: string;
  links: { github: string; linkedin: string; twitter?: string };
  hero: { intro: string[] };
  about: { paragraphs: string[]; focusAreas: FocusArea[] };
  projects: Project[];
  posts: Post[];
  experience: ExperienceEntry[];
  education: { program: string; institute: string; year: string; location: string; score?: string }[];
};

export const profile: Profile = {
  name: 'Hardik Parmar',
  title: 'Frontend Engineer',
  email: 'hardikparmar7001@gmail.com',
  links: {
    github: 'https://github.com/hardikparmarsde',
    linkedin: 'https://linkedin.com/in/hardik-parmar-9a51b3183',
  },

  hero: {
    intro: [
      'A frontend engineer shipping collaborative tools and AI interfaces. Two and a half years at Rapidise building a globally-deployed enterprise SaaS platform — live camera and IoT dashboards, device configuration, billing, live video. Now shipping open-source in the margins.',
    ],
  },

  about: {
    paragraphs: [
      "Most recently at Rapidise I shipped 10 production modules on a globally-deployed enterprise SaaS surveillance platform — NVR and camera configuration, live streaming, scheduled streams, billing, and live event notifications. In my first period there I shipped 5 production modules and built real-time IoT dashboards that render live MQTT events from 360° car dashcams and police bodycams over WebSockets.",
      'My core stack is React, Next.js, and TypeScript, with Redux Toolkit, TanStack Query, React Hook Form, Material UI and Tailwind, and I have also contributed to an Angular codebase. I translate Figma into pixel-perfect UIs and think carefully about loading, empty, error, and streaming states — the places where products feel unfinished when nobody pays attention to them.',
      'I contribute backend when a feature needs it: REST endpoints in Node/Express, MongoDB query optimization, JWT authentication middleware, HTML templates for a Puppeteer PDF pipeline. As the sole engineer, I built an Electron desktop app for Windows, macOS, and Linux that plays client playlists on wellness-pod audio hardware. It was released on macOS to US customers, with automatic HDMI audio detection.',
      "Outside work I write code because I like writing code. Marginalia and RepoCrawler are where I iterate on patterns I can't try at work — CRDT merges, multi-provider LLM responses, offline-first sync, the ergonomics of cited AI output.",
    ],
    focusAreas: [
      {
        kicker: '· Scale',
        title: 'Frontend Engineering',
        body: 'Reusable component architectures, design-system discipline, pixel-accurate Figma translation.',
      },
      {
        kicker: '· Pattern',
        title: 'AI-First Product UI',
        body: 'Provider-agnostic LLM pipelines, deadlines and fallbacks between providers, rate-limit-aware retries, and evals that measure precision and recall.',
      },
      {
        kicker: '· Platform',
        title: 'Realtime & Cross-platform',
        body: 'MQTT, Socket.IO, WebSocket-driven UIs; Electron desktop for Win/Mac/Linux with offline.',
      },
    ],
  },

  projects: [
    {
      slug: 'marginalia',
      title: 'Marginalia',
      tagline: 'A collaborative notebook for engineers',
      description:
        'A rich-text block editor built on Tiptap/ProseMirror, with real-time multiplayer through Yjs CRDT and an offline-first persistence layer. The goal was a tool that worked like Notion but lived on your own infrastructure — the kind of editor you wouldn’t be embarrassed to ship.',
      subdescription:
        "The hard parts were honest ones: bridging ProseMirror's ordered steps with Yjs's commutative updates without flicker; keeping long documents light with the browser's own content-visibility instead of a windowing library; and offline edits that don't clobber on reconnect.",
      tech: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tiptap/ProseMirror',
        'Yjs CRDT',
        'y-websocket',
        'IndexedDB',
        'Tailwind',
        'Framer Motion',
        'Jest · Playwright',
      ],
      highlights:
        'Checked Dec 2026: 25 unit tests and 9 browser tests passing · Lighthouse accessibility 96 and SEO 100 · CLS 0.',
      links: {
        live: 'https://marginalia-vert.vercel.app',
        source: 'https://github.com/hardikparmarsde/marginalia',
        caseStudy: '/projects/marginalia',
      },
      date: 'Dec 2026',
      images: [
        '/projects/marginalia-1.png',
        '/projects/marginalia-2.png',
        '/projects/marginalia-3.png',
        '/projects/marginalia-4.png',
      ],
    },
    {
      slug: 'repocrawler',
      title: 'RepoCrawler',
      tagline: 'AI contributor-onboarding for GitHub',
      description:
        'Paste a repository URL; in a few minutes, get open issues ranked for your skills, the contribution rules quoted from the project guide, setup commands, a folder map, and a suggested first issue.',
      subdescription:
        "AI estimates how hard each issue is; plain code does the ranking and checks that every quoted rule is really in the guide. Works with Groq, Gemini or Claude, and Groq takes over when Gemini is slow. Progress streams live and survives a refresh. I test the matches against issues I picked by hand: on a small set of 3 repos, precision@3 went from 0% to 44%.",
      tech: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Drizzle + Postgres',
        'Groq',
        'Gemini',
        'Claude',
        'Server-Sent Events',
        'NextAuth',
        'Octokit',
      ],
      links: {
        live: 'https://repocrawler.vercel.app',
        source: 'https://github.com/hardikparmarsde/repocrawler',
      },
      date: 'Oct 2026',
      images: ['/projects/repocrawler-1.png', '/projects/repocrawler-2.png', '/projects/repocrawler-3.png', '/projects/repocrawler-4.png'],
    },
  ],

  posts: [
    {
      slug: 'bridging-prosemirror-yjs',
      title: 'Bridging ProseMirror and Yjs without the flicker',
      excerpt:
        'Two cursors on the same character, no conflict modal, no visual flicker. The subtlety is in selection mapping.',
      date: '07 Dec 2026',
      readTime: '6 min',
    },
    {
      slug: 'content-visibility-virtualization',
      title: 'content-visibility: auto, or how browsers virtualize for free',
      excerpt:
        'How the browser can skip the work for blocks you can’t see, without a single line of windowing code.',
      date: '22 Nov 2026',
      readTime: '4 min',
    },
    {
      slug: 'pwa-offline-sync',
      title: 'Shipping a PWA that actually works offline',
      excerpt:
        'The service-worker pattern that stopped losing writes. Why IndexedDB + background sync is finally practical in 2026.',
      date: '14 Oct 2026',
      readTime: '7 min',
    },
  ],

  experience: [
    {
      role: 'Software Development Engineer 2',
      company: 'Rapidise Inc.',
      location: 'Ahmedabad',
      period: 'Jan 2026 → Dec 2026',
      body: 'Shipped 10 production modules on a globally-deployed enterprise SaaS and video surveillance platform: NVR and camera configuration, live streaming, scheduled streams, billing, AI event rules, and live event notifications. As the sole engineer, built an Electron + React desktop app for Windows, macOS, and Linux, released on macOS to US customers with automatic HDMI audio detection. Added REST endpoints and JWT authentication middleware with the backend team. Rejoined at L2 and received the Synergy Award (Q1 2026).',
    },
    {
      role: 'Career break',
      company: '',
      location: '',
      period: 'Mar 2025 → Dec 2025',
      body: '',
    },
    {
      role: 'Software Development Engineer',
      company: 'Rapidise Inc.',
      location: 'Ahmedabad',
      period: 'Aug 2023 → Feb 2025',
      body: 'Shipped 5 production modules. Built real-time IoT dashboards: live device events over MQTT, rendered in the browser over WebSockets, including 360° car dashcams and police bodycams. Contributed to a client project management platform in Angular: resource management, work logs, and project and task tracking.',
    },
    {
      role: 'Frontend Developer Intern',
      company: 'Zignuts Technolab',
      location: 'Gandhinagar',
      period: 'Dec 2022 → May 2023',
      body: 'Delivered the customer booking flow and partner-garage dashboard for a Dubai-based premium car maintenance platform (Next.js, Ant Design). Mobile-first, iOS/Safari tuned, Careem Pay integration.',
    },
  ],

  education: [
    {
      program: "Bachelor's of Engineering (Computer Engineering)",
      institute: 'Shankersinh Vaghela Bapu Institute of Technology',
      year: '2022',
      location: 'Gandhinagar, Gujarat',
      score: '6.92 CGPA',
    },
    {
      program: 'Diploma (Computer Engineering)',
      institute: 'N.B. Patel Polytechnic',
      year: '2019',
      location: 'Mehsana, Gujarat',
      score: '8.13 CGPA',
    },
  ],
};
