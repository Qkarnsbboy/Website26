// All projects on the site.
// The sidebar, the home page and each project page read from this list.
// To add a project, add one object here.

export type ProjectStatus = 'live' | 'wip' | 'planned';

// One screenshot on a project page, with an optional small title above it.
export interface Screenshot {
  src: string;
  title?: string;
}

// One row of the tech stack, for example "Backend" and "Python, FastAPI".
export interface TechStackRow {
  area: string;
  tools: string;
}

export interface Project {
  slug: string; // used in the page address: /projects/<slug>
  title: string;
  description: string;
  techStack?: TechStackRow[]; // shown at the end of the project page, if there is one
  images: Screenshot[]; // shown on the project page
  previewImage?: string; // home page picture; if missing, the first of images is used
  status: ProjectStatus;
  link: string | null; // live demo, if there is one
}

export const projects: Project[] = [
  {
    slug: 'skinstreet',
    title: 'Skin Street',
    description:
      'Takes historical prices for Counter-Strike skins and builds options chains on top of them, treating the skin market like a tradable asset.',
    techStack: [
      { area: 'Frontend', tools: 'Next.js, React, JavaScript, CSS, Lightweight Charts (TradingView)' },
      { area: 'Backend', tools: 'Python, FastAPI' },
      { area: 'Database', tools: 'PostgreSQL, SQLAlchemy' },
      { area: 'Data pipeline', tools: 'Python, CSMarketAPI' },
      { area: 'Modeling', tools: 'pandas, NumPy, SciPy' },
      { area: 'Infrastructure', tools: 'Render, Neon, GitHub Actions' },
    ],
    previewImage: '/assets/SkinStreet_Preview.png',
    images: [
      {
        src: '/assets/SkinStreet_Index.png',
        title: 'Market Index',
      },
      {
        src: '/assets/SkinStreet_HeatMap.png',
        title: 'Heat Map',
      },
      {
        src: '/assets/SkinStreet_Skins.png',
        title: 'Skins',
      },
      {
        src: '/assets/SkinStreet_PriceHistory.png',
        title: 'Price History',
      },
      {
        src: '/assets/SkinStreet_OptionsChain.png',
        title: 'Options Chain',
      },
    ],
    status: 'live',
    link: 'https://skinstreet.app/',
  },
  {
    slug: 'poker-hand-analyzer',
    title: 'Poker Hand Analyzer',
    description:
      'Input a poker hand and receive recommendations based on both poker theory and exploits.',
    techStack: [
      { area: 'Frontend', tools: 'React, TypeScript, Vite, Tailwind' },
      { area: 'Backend', tools: 'FastAPI, Python' },
      { area: 'Database', tools: 'PostgreSQL (Supabase)' },
      { area: 'Auth', tools: 'Supabase Auth' },
      { area: 'AI', tools: 'Claude API' },
      { area: 'Hosting', tools: 'Render' },
      { area: 'Testing and CI', tools: 'pytest, Vitest, GitHub CI' },
    ],
    images: [
      {
        src: '/assets/Poker_Analyzer_App.png',
        title: 'Analyze',
      },
      {
        src: '/assets/Poker_Analyzer_NewHand.png',
        title: 'New Hand',
      },
      {
        src: '/assets/Poker_Analyzer_SavedHands.png',
        title: 'Saved Hands',
      },
    ],
    status: 'live',
    link: 'https://pokerhandanalyzer.app/',
  },
  {
    slug: 'strategy-visualizer',
    title: 'Strategy Visualizer',
    description:
      'Plot the payoff of an option or spread, while also viewing its break-even point and Greeks.',
    images: [{ src: '/assets/Strategy_Visualizer_App.png', title: 'Inputs + Payoff Diagram' }],
    status: 'live',
    link: 'https://strategy-visualizer-hazel.vercel.app/',
  },
];

// The text shown for each status, for example "[live ↗]".
export const statusLabels: Record<ProjectStatus, string> = {
  live: 'live',
  wip: 'wip',
  planned: 'planned',
};
