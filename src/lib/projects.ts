export type ProjectMetric = { value: string; label: string };
export type ProjectSection = { heading: string; body: string; list?: string[] };
export type ProjectLink = { label: string; href: string; download?: string };
export type ProjectShot = { src: string; caption: string };

export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  tags: string[];
  summary: string;
  coverKind: "mywallet" | "browser";
  /** Real product screenshot for the cover. A "mywallet" cover falls back to a CSS-drawn phone when omitted. */
  coverImage?: string;
  /** Address shown in the browser frame of a "browser" cover. */
  coverUrl?: string;
  video?: { src: string; poster: string; caption: string };
  gallery?: ProjectShot[];
  palette: { primary: string; secondary: string; tertiary: string; quaternary: string };
  metrics: ProjectMetric[];
  sections: ProjectSection[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "hey-dango",
    title: "Hey Dango — Dango Board",
    role: "Founder & Product Lead",
    period: "2026 — now",
    tags: ["0→1 product", "AI agents", "MCP", "SaaS"],
    summary:
      "A cozy Jira + Confluence for AI agent teams: one owner, a few people and a crew of AI teammates plan, write, build and ship in one place, and nothing ships without the owner's go. Live at heydango.com.",
    coverKind: "browser",
    coverImage: "/assets/hey-dango/board.jpg",
    coverUrl: "board.heydango.com",
    video: {
      src: "/assets/hey-dango/launch.mp4",
      poster: "/assets/hey-dango/launch-poster.jpg",
      caption: "The launch video: plan, build and ship with your AI team.",
    },
    gallery: [
      { src: "/assets/hey-dango/home.jpg", caption: "🏠 Home: what needs you, the sprint and the team today" },
      { src: "/assets/hey-dango/sprints.jpg", caption: "🏃 Sprints: capacity per teammate, burn-down and velocity" },
      { src: "/assets/hey-dango/ticket.jpg", caption: "🎫 A ticket: ▶️ Code this ticket, hand it to your AI app, or ask an agent" },
      { src: "/assets/hey-dango/connect-ai.jpg", caption: "🔌 Connect AI apps: Claude, ChatGPT, Gemini and Cursor over MCP" },
    ],
    palette: {
      primary: "#C2456A",
      secondary: "#7FA35B",
      tertiary: "#F6EBD9",
      quaternary: "#8A4B2A",
    },
    metrics: [
      { value: "43", label: "sprints shipped" },
      { value: "13", label: "AI teammates on the crew" },
      { value: "37", label: "MCP tools for AI apps" },
      { value: "v3.4", label: "live release" },
    ],
    sections: [
      {
        heading: "The idea",
        body: "AI tools can now write specs, designs and code, but working with several of them feels like juggling chat tabs: no shared plan, no record of who did what, and no clear moment where a human says yes. Dango Board gives a small team and its AI teammates one board, one wiki and one sprint, where every step is visible and the owner always knows what needs them.",
      },
      {
        heading: "How I run it",
        body: "I run Hey Dango as its owner and product lead, with a crew of named AI teammates working the same sprint pipeline a product team would: Plan, Build, Ship, Learn. Every ticket carries its own acceptance criteria, design comes before build, QA tests each criterion, and I make every ship call.",
        list: [
          "🦁 Leo plans the sprint, 🐰 Poppy owns product, 🐱 Mochi designs",
          "🐨 Koa leads engineering, 🐧 Bubbles runs QA on every acceptance criterion",
          "Each sprint leaves a planning doc, design notes, a test plan, release notes and a report",
          "New teammates join only on the owner's approval",
        ],
      },
      {
        heading: "What shipped",
        body: "Across 43 sprints it grew from a kanban board into a full workspace for product builders, now at v3.4.0.",
        list: [
          "Epics, stories, sprints with burn-down, a timeline, and boards with your own columns",
          "🏠 Home and 🔔 Inbox: what needs you, the sprint, and what the team did today",
          "A docs wiki with history, comments, and private or read-only spaces",
          "AI teammates on your own Claude, OpenAI or Gemini key, plus Discuss and Dango Chat",
          "37 MCP tools, so Claude Code, claude.ai, ChatGPT and other AI apps work the board as teammates",
          "▶️ Code this ticket: a draft change in a sandbox, opened as a pull request only on your click, never merged",
          "Owner, admin, member and viewer roles; several workspaces per person; export and delete",
        ],
      },
      {
        heading: "Where it stands",
        body: "Dango Board is live at board.heydango.com, with a public front door at heydango.com, Google sign-in and real testers signing up. An operator console tracks sign-ups, feedback and usage, and warns before the database plan runs out. Next on the roadmap: the first coding run that goes straight to a pull request.",
      },
    ],
    links: [
      { label: "Visit heydango.com ↗", href: "https://heydango.com" },
      { label: "Open Dango Board ↗", href: "https://board.heydango.com" },
    ],
  },
  {
    slug: "mywallet",
    title: "MyWallet — Integrated Digital Payment Service",
    role: "UX Researcher & Designer · Undergraduate Thesis",
    period: "ITB · 2021 — 2022",
    tags: ["User research", "UCD", "Figma", "Usability testing"],
    summary:
      "A mobile app concept that integrates multiple e-wallets and bank accounts into one dashboard — pay, transfer, top up, and track finances across every service you already use, without juggling apps.",
    coverKind: "mywallet",
    coverImage: "/assets/mywallet-app-screenshot.png",
    palette: {
      primary: "#15959C",
      secondary: "#9767FF",
      tertiary: "#239B1A",
      quaternary: "#E6572C",
    },
    metrics: [
      { value: "100%", label: "task completion rate" },
      { value: "89/100", label: "System Usability Scale" },
      { value: "6.58/7", label: "ease-of-use (SEQ)" },
      { value: "120", label: "survey respondents" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Indonesia's digital payment landscape exploded — 16 e-money providers and counting by 2020 — and with it came a new problem: money scattered across GoPay, ShopeePay, OVO and bank accounts, promos locked to whichever service a merchant happened to accept, and no single place to see or manage it all.",
        list: [
          "Balances spread thin across services, with idle \"stuck\" balances",
          "No unified financial record across wallets",
          "Promos and merchant acceptance tied to a single service",
          "Repetitive, manual top-ups for every wallet",
        ],
      },
      {
        heading: "Approach",
        body: "I ran this as a full user-centered design (UCD) project end to end — research, synthesis, design, and testing — across four iterative stages, validated with 120 survey respondents (95% confidence, 10% margin of error) and moderated usability testing.",
        list: [
          "1. Specifying the context of use",
          "2. Specifying user requirements",
          "3. Producing design solutions (low-fi → high-fi, 3 iterations)",
          "4. Evaluating the design against usability & UX goals",
        ],
      },
      {
        heading: "What shipped",
        body: "Research converged on 13 core features spanning a unified dashboard, a MyWallet business model that bridges balance transfers between services, automatic financial recording, and budgeting — designed first as low-fidelity flows, then a full high-fidelity UI in a turquoise-led palette (Poppins typeface) built and tested in Figma.",
        list: [
          "Main menu & dashboard, linked accounts",
          "Pay, QR scanner, transfer, top up & auto top-up",
          "Automatic financial recording & budgeting",
          "Financial dashboard & notifications",
        ],
      },
      {
        heading: "Results",
        body: "Tested across 3 iterations with 5 participants completing 11 realistic task scenarios each. Every metric cleared its published benchmark: task completion rate hit 100% (vs. a 78% benchmark), SEQ averaged 6.58/7 (vs. 5.6), the SUS averaged 89/100 — \"excellent\" territory — and the IMI value/usefulness subscale averaged 6.5/7, meaning testers found it genuinely helpful, not just usable.",
      },
    ],
    links: [
      {
        label: "View Figma prototype ↗",
        href: "https://www.figma.com/proto/oBCAhTR9Im5KsGRq5kPDLa/Low-Fidelity?node-id=490-11514&page-id=0%3A1&starting-point-node-id=490%3A11514&t=iEHyLtfvbMXLZQdc-1",
      },
      {
        label: "Read the thesis paper (PDF)",
        href: "/assets/mywallet-thesis-paper.pdf",
        download: "Ichsan Sholeh Abdurrahim - MyWallet Thesis.pdf",
      },
    ],
  },
];
