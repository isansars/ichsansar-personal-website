export type ProjectMetric = { value: string; label: string };
export type ProjectSection = { heading: string; body: string; list?: string[] };
export type ProjectLink = { label: string; href: string; download?: string };
export type ProjectShot = { src: string; caption: string; portrait?: boolean };

export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  tags: string[];
  summary: string;
  coverKind: "mywallet" | "devices" | "dashboard";
  /** Real product screenshot for the cover. A "mywallet" cover falls back to a CSS-drawn phone when omitted. */
  coverImage?: string;
  /** The phone screenshot that overlaps the desktop one in a "devices" cover. */
  coverPhoneImage?: string;
  /** Colour behind the phone mockup status bar; match the top of the phone screenshot. */
  coverPhoneStatusBg?: string;
  /** The rendered device mockup the cover shows (scripts/render-mockups.mjs); width and height in CSS pixels. */
  coverMockup?: { src: string; width: number; height: number };
  /** For work with no public screenshots: a drawn web-app screen (DashboardMockup) with these labels. */
  dashboard?: { app: string; url: string; nav: string[]; stats: string[]; columns: string[]; statuses: string[] };
  video?: { src: string; poster: string; caption: string };
  /** A walkthrough hosted on YouTube, shown as an embedded player (privacy-enhanced youtube-nocookie). */
  youtube?: { id: string; title: string; caption: string };
  gallery?: ProjectShot[];
  palette: { primary: string; secondary: string; tertiary: string; quaternary: string };
  metrics: ProjectMetric[];
  sections: ProjectSection[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "dango-board",
    title: "Dango Board",
    role: "Founder & Product Lead · Hey Dango",
    period: "2026 — now",
    tags: ["0→1 product", "AI agents", "MCP", "SaaS"],
    summary:
      "A cosy Jira + Confluence for AI agent teams: one owner, a few people and a crew of AI teammates plan, write, build and ship in one place, and nothing ships without the owner's go. Hey Dango's first product, live at board.heydango.com.",
    coverKind: "devices",
    coverImage: "/assets/dango-board/board.jpg",
    coverPhoneImage: "/assets/dango-board/phone-board.jpg",
    coverPhoneStatusBg: "#fbf6fc",
    coverMockup: { src: "/assets/dango-board/mockup.webp", width: 584, height: 506 },
    video: {
      src: "/assets/dango-board/launch.mp4",
      poster: "/assets/dango-board/launch-poster.jpg",
      caption: "The launch film: plan, build and ship with your AI team. (It predates the v3.8 purple refresh.)",
    },
    gallery: [
      { src: "/assets/dango-board/home.jpg", caption: "🏠 Home: what needs you, the sprint and the team at work" },
      { src: "/assets/dango-board/sprints.jpg", caption: "🏃 Sprints: capacity per teammate, burn-down and velocity" },
      { src: "/assets/dango-board/ticket.jpg", caption: "🎫 A ticket: ▶️ Code this ticket, hand it to your AI app, or ask an agent" },
      { src: "/assets/dango-board/connect-ai.jpg", caption: "🔌 Connect AI apps: Claude, ChatGPT and Gemini over MCP" },
    ],
    palette: {
      primary: "#9333ea",
      secondary: "#c084fc",
      tertiary: "#f3e8ff",
      quaternary: "#7e22ce",
    },
    metrics: [
      { value: "47", label: "sprints shipped" },
      { value: "13", label: "AI teammates, plus on-call specialists" },
      { value: "37", label: "MCP tools for AI apps" },
      { value: "v3.8", label: "live release" },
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
          "On-call specialists for security, legal, cost and marketing review the work that needs them",
          "Each sprint leaves a plan, design notes, a test plan, release notes and a report",
        ],
      },
      {
        heading: "What shipped",
        body: "Across 47 sprints it grew from a kanban board into a full workspace for product builders, now at v3.8.",
        list: [
          "Epics, stories, sprints with burn-down, a timeline, and boards with your own columns",
          "🏠 Home and 🔔 Inbox: what needs you, the sprint, and what the team did today",
          "A docs wiki with history, comments, and private or read-only spaces",
          "AI teammates on your own Claude, OpenAI or Gemini key, plus Discuss and Dango Chat",
          "37 MCP tools, so Claude Code, claude.ai, ChatGPT and other AI apps work the board as teammates",
          "▶️ Code this ticket drafts a change in a sandbox; with ⤴️ Straight to a PR, a run whose checks all pass opens its own pull request, never merged",
          "Owner, admin, member and viewer roles, a fresh sign-in before risky actions, and rate limits",
          "v3.8: a refresh in the logo's purple, line icons, and a drawn face for every AI teammate",
        ],
      },
      {
        heading: "Where it stands",
        body: "Dango Board is live at board.heydango.com, with a public front door at heydango.com that now shows Hey Dango's two products side by side: Dango Board and Dango Studio. Real testers sign up through Google, and an operator console tracks sign-ups, feedback and usage, and warns before the database plan runs out. Next: test plans that record which acceptance criteria they were written against.",
      },
    ],
    links: [
      { label: "Open Dango Board ↗", href: "https://board.heydango.com" },
      { label: "Visit heydango.com ↗", href: "https://heydango.com" },
    ],
  },
  {
    slug: "dango-studio",
    title: "Dango Studio",
    role: "Founder & Product Lead · Hey Dango",
    period: "2026 — now",
    tags: ["0→1 product", "AI agents", "Content ops", "MCP"],
    summary:
      "Your AI content team: campaigns and their pieces (films, posts, ads, articles, emails, landing pages) move from brief to published on one board. AI teammates research and draft, and people approve at the gates. Hey Dango's second product, live at studio.heydango.com.",
    coverKind: "devices",
    coverImage: "/assets/dango-studio/front-door.jpg",
    coverPhoneImage: "/assets/dango-studio/phone-front-door.jpg",
    coverPhoneStatusBg: "#fce8f2",
    coverMockup: { src: "/assets/dango-studio/mockup.webp", width: 584, height: 506 },
    gallery: [
      { src: "/assets/dango-studio/home.jpg", caption: "🏠 Home: this week's publishing, what needs you and every campaign" },
      { src: "/assets/dango-studio/team.jpg", caption: "🦔 The content team: what each AI teammate drafts, and for which stage" },
      { src: "/assets/dango-studio/piece.jpg", caption: "◆ A piece: the brief gate, its parts, and the next AI step" },
      { src: "/assets/dango-studio/calendar.jpg", caption: "📅 The calendar: every piece by publish date, with gaps per channel" },
    ],
    palette: {
      primary: "#ec4899",
      secondary: "#f472b6",
      tertiary: "#fde7f3",
      quaternary: "#be185d",
    },
    metrics: [
      { value: "6", label: "sprints shipped, to v0.6" },
      { value: "6", label: "AI content teammates" },
      { value: "3", label: "approval gates on every piece" },
      { value: "14", label: "MCP tools for AI apps" },
    ],
    sections: [
      {
        heading: "The idea",
        body: "Content teams juggle briefs, scripts, storyboards and approvals across docs, chats and spreadsheets. AI can draft all of it in minutes, but then nobody can see what was approved, by whom, or whether an asset is licensed. Dango Studio takes what already works in Dango Board, a visible AI team and the habit of never shipping without a person's yes, and points it at campaigns instead of code.",
      },
      {
        heading: "How it works",
        body: "A campaign has a goal, channels and dates. Each piece has a type, and moves through the stages that type needs: a film goes Brief → Script → Storyboard → Production → Edit → Review → Scheduled → Published. A cast of AI teammates drafts along the way, and three ◆ gates record who approved and when. An AI teammate or app can never pass a gate.",
        list: [
          "🦔 Hazel researches, 🐝 Juni plans the brief, 🦜 Quill writes scripts",
          "🦋 Lumi writes copy, 🦝 Remy draws storyboard frames, 📣 Spark leads the team",
          "◆ The brief, ◆ the make (script, storyboard or copy) and ◆ the final review",
        ],
      },
      {
        heading: "What shipped",
        body: "Six sprints in, built by the same AI build team and process as Dango Board, on its design system.",
        list: [
          "Campaigns, a pipeline by type of piece, and a content calendar by month and week that shows gaps per channel",
          "A piece's parts (brief, script, storyboard, copy) written in place, with the next step and who drafts it",
          "Rights as part of done: every asset carries a licence and a made-with-AI flag",
          "Three AI modes: AI apps only (the default), your own Claude key (encrypted), or Hey Dango's Claude with a daily cap",
          "14 MCP tools over OAuth 2.1, so Claude or ChatGPT can read and draft, but never approve",
          "An operators' view, rate limits and security headers, matching Dango Board",
        ],
      },
      {
        heading: "Where it stands",
        body: "Dango Studio is live at studio.heydango.com at v0.6, with its own board, its own repository and its own pink logo, and it sits next to Dango Board on heydango.com. Next on its roadmap is the last step of the loop: publishing, and a results note per piece that feeds the next brief.",
      },
    ],
    links: [
      { label: "Open Dango Studio ↗", href: "https://studio.heydango.com" },
      { label: "Visit heydango.com ↗", href: "https://heydango.com" },
    ],
  },
  {
    slug: "finny",
    title: "Finny",
    role: "Founder & Builder · Personal product",
    period: "2026 — now",
    tags: ["Personal finance", "0→1 product", "Offline-first", "Next.js"],
    summary:
      "A personal financial record dashboard: add a spend in seconds, read the month's bank e-statement, and see the month at a glance. It replaces the two Excel workbooks I kept my money in, and works on the phone and the desktop, even offline.",
    coverKind: "devices",
    coverImage: "/assets/finny/desktop-home.jpg",
    coverPhoneImage: "/assets/finny/phone-home.jpg",
    coverPhoneStatusBg: "#fae8f4",
    coverMockup: { src: "/assets/finny/mockup.webp", width: 584, height: 506 },
    gallery: [
      { src: "/assets/finny/desktop-budget.jpg", caption: "Budget: the month's plan by category, and what's left" },
      { src: "/assets/finny/desktop-transactions.jpg", caption: "Transactions: every record, where it came from, ready to check" },
      { src: "/assets/finny/desktop-reports.jpg", caption: "Reports: cashflow over six months, down to each category" },
      { src: "/assets/finny/desktop-accounts.jpg", caption: "Accounts: banks, e-wallets, cash and credit cards in one place" },
      { src: "/assets/finny/phone-home.jpg", caption: "Home on a phone: the month, budget warnings and spending", portrait: true },
      { src: "/assets/finny/phone-budget.jpg", caption: "Budget on a phone", portrait: true },
      { src: "/assets/finny/phone-transactions.jpg", caption: "Transactions on a phone", portrait: true },
      { src: "/assets/finny/phone-reports.jpg", caption: "Cashflow on a phone", portrait: true },
    ],
    palette: {
      primary: "#be185d",
      secondary: "#ec4899",
      tertiary: "#fde7f3",
      quaternary: "#a78bfa",
    },
    metrics: [
      { value: "2 → 1", label: "Excel workbooks replaced by one app" },
      { value: "5", label: "bank e-statement layouts read from PDF" },
      { value: "Offline", label: "add, fix and delete with no signal" },
      { value: "v0.22", label: "live release" },
    ],
    sections: [
      {
        heading: "The idea",
        body: "For years I kept my money in two Excel workbooks: one for the daily books and one for wealth management. Recording a coffee meant opening a laptop, bank statements were typed in by hand, and seeing where the month went took a pivot table. Finny is the app I wanted instead: quick on a phone, one place for everything, and able to check itself against the bank.",
      },
      {
        heading: "How I build it",
        body: "Finny is planned and shipped the same way as Dango Board: on its own board in Dango Board, with the same AI team and process. Every ticket has a why and numbered acceptance criteria, design notes come before UI work, a QA suite checks each criterion with screenshots, and release notes follow every release. Twenty-two sprints shipped so far, one at a time.",
        list: [
          "Privacy as a rule: my real financial data never goes into code, tests or screenshots (the pictures here use made-up numbers)",
          "Money is stored as whole sen (rupiah × 100), never as floating-point numbers",
          "Next.js 16, Drizzle and Postgres (Neon) on Vercel, with Google sign-in for an allow-listed few",
        ],
      },
      {
        heading: "What it does",
        body: "Finny covers both workbooks' jobs, the daily record and the bigger picture.",
        list: [
          "Add a spend, income or transfer in seconds, with the category suggested from history",
          "Read a bank's PDF e-statement on the device (BCA, BCA credit card, Mandiri, Krom, BRI credit card) and match it against what's recorded",
          "Import the old workbooks, and check that Finny says what they say",
          "Budgets by category, goals, an emergency fund, recurring bills, debts and assets",
          "Reports (cashflow, balance sheet, spending pace) and a month-end review that closes each month",
          "Works offline on the phone: changes wait and sync, nothing is overwritten without asking, and a delete can be undone",
        ],
      },
      {
        heading: "Where it stands",
        body: "Finny is at v0.22 and in daily use. The test now is a whole month run in Finny alone, without the workbooks, and the next sprint follows from what that month turns up. The code is open on GitHub.",
      },
    ],
    links: [{ label: "View the code on GitHub ↗", href: "https://github.com/isansars/Finny" }],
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
  {
    slug: "mekari-partner-platform",
    title: "Mekari Partner Platform",
    role: "Product Manager, Leads Management",
    period: "Mekari · 2023 — 2024",
    tags: ["B2B SaaS", "Partner platform", "Referral program", "Lead management"],
    summary:
      "A self-serve portal where Mekari's partners register leads for Mekari products, follow each one from new to won, and see the commission it earns. I built it from scratch for referral partners, corporate resellers and system integrators.",
    coverKind: "devices",
    coverImage: "/assets/mekari-partner-platform/dashboard.jpg",
    coverMockup: { src: "/assets/mekari-partner-platform/mockup.webp", width: 580, height: 512 },
    gallery: [
      { src: "/assets/mekari-partner-platform/dashboard.jpg", caption: "Dashboard: codes applied, leads, conversions and commission paid, with leads by status" },
      { src: "/assets/mekari-partner-platform/lead-registration.jpg", caption: "Lead registration: partners pick the Mekari products and submit a lead under their referral code" },
      { src: "/assets/mekari-partner-platform/programs.jpg", caption: "Programs: one referral program per Mekari product, with leads, wins and conversion rate" },
      { src: "/assets/mekari-partner-platform/program-detail.jpg", caption: "A program: the partner's referral link and code, and every lead from new to won or lost" },
      { src: "/assets/mekari-partner-platform/commission.jpg", caption: "Commission: each lead's subscription, gross and net commission, and payout status" },
    ],
    youtube: {
      id: "CeogUIrbftE",
      title: "Tutorial - Mekari Partner Platform",
      caption: "Mekari's own walkthrough of the Mekari Partner Platform.",
    },
    palette: { primary: "#651FFF", secondary: "#B79CFF", tertiary: "#1B1830", quaternary: "#EEE8FF" },
    metrics: [
      { value: "+25%", label: "partner satisfaction" },
      { value: "3", label: "partnership models on one platform" },
      { value: "4.32/5", label: "team satisfaction score" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Mekari grows partly through partners: content creators and consultants who refer customers, resellers who sell Mekari products, and system integrators who build on them. Each model needed a way to bring in leads, see what happened to them, and get paid, without going through the partnership team for every question.",
      },
      {
        heading: "What I built",
        body: "As Product Manager for Leads Management I took the platform from nothing to a working product for all three partnership models. A partner signs up, gets a referral code and can follow every lead from first registration to a won deal.",
        list: [
          "Dashboard: codes applied, leads, conversions and commission paid, with leads split into New, In process and Won",
          "Lead registration for Mekari products, tied to the partner's referral code",
          "Program overview with the details of each partner program",
          "Commission menu that shows each payout and marks it Paid once it reaches the partner's account",
          "Profile with a request flow for changing partner data",
        ],
      },
      {
        heading: "How I worked",
        body: "I worked with the partnership team on the whole lead-generation process and kept partner and lead data in sync across Mekari's systems. I kept executives and the development team aligned on the product strategy, which the team rated 4.32 out of 5.",
      },
      {
        heading: "Results",
        body: "Partner satisfaction rose 25%. The same work cut the time to pay partners by 78.6% and the cost of paying them by 80%; see the Referral Disbursement Dashboard.",
      },
    ],
    links: [
      {
        label: "Mekari Partner help center ↗",
        href: "https://help-center.mekari.com/hc/en-us/categories/25688098860185-Mekari-Partner",
      },
      { label: "Watch the tutorial on YouTube ↗", href: "https://www.youtube.com/watch?v=CeogUIrbftE" },
      { label: "Referral Disbursement Dashboard →", href: "/projects/mekari-referral-disbursement" },
    ],
  },
  {
    slug: "mekari-referral-disbursement",
    title: "Referral Disbursement Dashboard",
    role: "Product Manager, Leads Management",
    period: "Mekari · 2023 — 2024",
    tags: ["Internal tool", "Payouts", "Commission", "Automation"],
    summary:
      "Known inside Mekari as the Referral Disbursement Backyard: the dashboard that took partner commission payouts from Excel and hand-offs between three teams to one automated flow. It made payouts faster and cut the cost of each disbursement by 80% by paying partners in batches.",
    coverKind: "devices",
    coverImage: "/assets/mekari-referral-disbursement/need-granted.jpg",
    coverMockup: { src: "/assets/mekari-referral-disbursement/mockup.webp", width: 580, height: 542 },
    gallery: [
      { src: "/assets/mekari-referral-disbursement/tax-review.jpg", caption: "Need tax review: commissions from won referral deals, waiting for the tax team" },
      { src: "/assets/mekari-referral-disbursement/approve-tax.jpg", caption: "Approve tax: the partner's tax ID, bank details and commission, from gross to net (sample data)" },
      { src: "/assets/mekari-referral-disbursement/need-granted.jpg", caption: "Need granted: the total commission to pay and the partners waiting, ready to pay in one batch" },
      { src: "/assets/mekari-referral-disbursement/history.jpg", caption: "Disbursement history: every commission already paid out" },
    ],
    palette: { primary: "#3A1A9E", secondary: "#8F66FF", tertiary: "#1B1830", quaternary: "#EEE8FF" },
    metrics: [
      { value: "−78.6%", label: "time to pay partners" },
      { value: "−80%", label: "disbursement admin cost" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Every referred lead that closed meant a commission to pay, and all of it was manual. Finance AR entered each deal and worked out the commission, the tax team checked the tax data, and once it was approved Finance AP checked it again and paid the partner by hand. Everything was tracked in Excel. Partners couldn't see where their commission stood, so to follow up on what they had earned they had to contact the partnership team first.",
      },
      {
        heading: "What I built",
        body: "A dashboard that runs the whole commission flow, from calculation through the tax check and approval to payout, so nothing is passed around in spreadsheets. Each step shows up for the partner in the Mekari Partner Platform, so they can follow their own commission without asking anyone. Payouts go out in batches instead of one transfer per partner.",
      },
      {
        heading: "Results",
        body: "Commission now reaches partners within a much shorter SLA, with the time to pay down 78.6%. Batching the transfers cut the disbursement admin fees by 80%. Partners follow their commission themselves, so the partnership team no longer fields those follow-ups.",
      },
    ],
    links: [{ label: "Mekari Partner Platform →", href: "/projects/mekari-partner-platform" }],
  },
  {
    slug: "mekari-internal-tools",
    title: "Internal Tools Dashboard",
    role: "Product Manager, Leads Management",
    period: "Mekari · 2023 — 2024",
    tags: ["Internal tool", "Partnership ops", "Partner data"],
    summary:
      "Known inside Mekari as the Partnership Backyard: the internal tool the partnership team uses to manage the data behind the Mekari Partner Platform.",
    coverKind: "dashboard",
    dashboard: {
      app: "Partnership Backyard",
      url: "Internal tool · Partnership team",
      nav: ["Partners", "Leads", "Programs", "Referral codes"],
      stats: ["Active partners", "Open leads", "Leads won", "Programs"],
      columns: ["Partner", "Program", "Leads", "Status"],
      statuses: ["Active", "In review", "Active"],
    },
    palette: { primary: "#1B1830", secondary: "#651FFF", tertiary: "#B79CFF", quaternary: "#EEE8FF" },
    metrics: [],
    sections: [
      {
        heading: "The problem",
        body: "Once partners could sign up, register leads and follow their commission in the Mekari Partner Platform, the partnership team needed somewhere to manage all of that data from Mekari's side.",
      },
      {
        heading: "What I built",
        body: "An internal back office where the partnership team manages Mekari Partners and their data: who the partners are, which programs they're in, and the leads they bring in. What the team sets here is what partners see in the Mekari Partner Platform.",
      },
    ],
    links: [{ label: "Mekari Partner Platform →", href: "/projects/mekari-partner-platform" }],
  },
  {
    slug: "tokopedia-brand-ip-portal",
    title: "Brand IP Protection Portal",
    role: "Associate Product Manager, Risk Management (Trust & Safety)",
    period: "GoTo · Tokopedia · 2022 — 2023",
    tags: ["Trust & Safety", "Self-serve portal", "Intellectual property", "Compliance"],
    summary:
      "ipp.tokopedia.com, the self-serve portal where brand owners verify their intellectual property and report Tokopedia listings that infringe it, then follow each report until it is resolved.",
    coverKind: "devices",
    coverImage: "/assets/tokopedia-brand-ip-portal/ip-submissions.jpg",
    coverMockup: { src: "/assets/tokopedia-brand-ip-portal/mockup.webp", width: 580, height: 542 },
    gallery: [
      { src: "/assets/tokopedia-brand-ip-portal/login.jpg", caption: "Sign-in: one account per company, so a brand's IP and reports live in one place" },
      { src: "/assets/tokopedia-brand-ip-portal/add-ip-right.jpg", caption: "Add an IP right: trademark, copyright, design or patent, with its certificate" },
      { src: "/assets/tokopedia-brand-ip-portal/ip-submissions.jpg", caption: "IP submissions: each right's verification status, with the legal team's note when one is rejected" },
      { src: "/assets/tokopedia-brand-ip-portal/report-form.jpg", caption: "Report a violation: pick a verified IP, paste many listing links at once, give a reason and evidence" },
      { src: "/assets/tokopedia-brand-ip-portal/reports.jpg", caption: "Reports: progress per report, and how many listings were taken down or rejected" },
      { src: "/assets/tokopedia-brand-ip-portal/report-detail.jpg", caption: "Report detail: the status of every reported listing, for official stores and regular merchants" },
    ],
    palette: { primary: "#007F0C", secondary: "#6DD47E", tertiary: "#0B3D17", quaternary: "#E9F8EC" },
    metrics: [],
    sections: [
      {
        heading: "The problem",
        body: "Tokopedia has millions of sellers, and brand owners need a dependable way to get listings that copy their trademark, copyright, design or patent taken down. Each report has to be checked against the brand's proof of ownership, and the process has to follow Indonesian IP regulation.",
      },
      {
        heading: "What I worked on",
        body: "As the Associate Product Manager in Risk Management, I worked on the portal brand owners use to protect their IP:",
        list: [
          "One-time IP submission: a brand registers each trademark, copyright, design or patent once, with its certificate, and Tokopedia's legal team verifies it before the brand can report.",
          "Bulk infringement reports: pick a verified IP, paste many listing links at once, and choose a reason, which decides how the merchant is notified and can counterclaim.",
          "Real-time tracking: each report shows its progress and the outcome for every listing (taken down, in progress or rejected, with the reason).",
        ],
      },
      {
        heading: "How I worked",
        body: "I analysed data and regulation to keep the product compliant, wrote the PRDs (background, objectives, workflow, data handling and user stories), ran the sprints with engineering, and agreed success metrics with the risk team.",
      },
    ],
    links: [{ label: "Visit ipp.tokopedia.com", href: "https://ipp.tokopedia.com/" }],
  },
  {
    slug: "tokopedia-digital-goods-b2b2c",
    title: "Digital Goods B2B2C Integrations",
    role: "Product Management Intern, Digital Goods B2B2C",
    period: "GoTo · Tokopedia · 2021 — 2022",
    tags: ["B2B2C", "API integration", "Digital goods", "Partner onboarding"],
    summary:
      "Tokopedia sells its digital goods, from phone credit and data to electricity, water and BPJS bills, through partners' own apps over the B2B Digital API. I ran the integration of more than 15 of those partners, from first test to go-live.",
    coverKind: "dashboard",
    dashboard: {
      app: "B2B Digital Partners",
      url: "Client integration tracker",
      nav: ["Clients", "Sandbox tests", "Production tests", "Go-live"],
      stats: ["Clients in integration", "Sandbox passed", "Production passed", "Live"],
      columns: ["Client", "Product", "Stage", "Status"],
      statuses: ["Sandbox", "Production test", "Live"],
    },
    palette: { primary: "#007F0C", secondary: "#42B549", tertiary: "#0B3D17", quaternary: "#E9F8EC" },
    metrics: [
      { value: "15+", label: "client integrations managed" },
      { value: "−25%", label: "onboarding time" },
      { value: "+20%", label: "client satisfaction" },
      { value: "IDR 3.8B", label: "TPV projected from 3 clients in 3 months" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Every partner that wanted to sell Tokopedia's digital goods had to integrate the B2B Digital API: get a token, then run inquiry, checkout and order-status calls for each product category. With many partners integrating at once, each at a different stage, it was easy for a project to stall and hard to see where it stood.",
      },
      {
        heading: "What I did",
        body: "I owned client integration for the B2B2C team:",
        list: [
          "Tracked and updated the status of every integration, so each project stayed on plan.",
          "Prepared and checked production test cases with each partner, covering the token flow and every category they sold (prepaid and postpaid phone credit, data, PLN, PDAM and BPJS).",
          "Designed a new onboarding process for partners, which cut onboarding time by 25% and raised client satisfaction by 10%.",
        ],
      },
      {
        heading: "Results",
        body: "I ran more than 15 integrations at the same time, and client satisfaction rose by 20%. Three of the clients I onboarded were projected to bring IDR 3.8 billion in TPV in their first three months.",
      },
    ],
    links: [{ label: "Tokopedia Digital Solusi →", href: "https://www.tokopedia.com/partner/" }],
  },
  {
    slug: "mamikos-singgahsini",
    title: "Singgahsini Owner Supply",
    role: "Product Manager & Supply Lead",
    period: "Mamikos · 2024 — 2025",
    tags: ["Supply growth", "Owner experience", "Property management", "Marketplace"],
    summary:
      "Singgahsini is Mamikos's managed-kos service: owners hand over their property, and Mamikos runs marketing, bookings, rent collection and day-to-day operations. I led the supply side, bringing more exclusive kos into the programme and giving owners a live view of how their property was doing.",
    coverKind: "dashboard",
    dashboard: {
      app: "Singgahsini Owner",
      url: "Owner dashboard",
      nav: ["Overview", "Surveys", "Bookings", "Check-in / out"],
      stats: ["Rooms managed", "Occupancy", "Surveys this week", "Check-ins this month"],
      columns: ["Tenant", "Room", "Stage", "Status"],
      statuses: ["Survey", "Booked", "Checked in"],
    },
    palette: { primary: "#0E7A3D", secondary: "#1BAA56", tertiary: "#0A3B21", quaternary: "#E8F6EE" },
    metrics: [
      { value: "+15%", label: "owner engagement in the first quarter of Owner Canvassing" },
      { value: "+10%", label: "owner satisfaction after the real-time owner dashboard" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Singgahsini grows only as fast as it signs good properties, and it keeps them only while owners trust the service. Owners had little visibility once they handed their kos over: they couldn't see who had come to view a room, who had booked, or who was moving in or out without asking the team. That made new owners hesitant to join and existing ones more likely to churn.",
      },
      {
        heading: "What I worked on",
        body: "As Product Manager and Supply Lead, I worked on both getting owners in and keeping them:",
        list: [
          "Owner Canvassing, a structured programme for finding and signing exclusive kos owners, which lifted owner engagement by 15% in its first quarter.",
          "A real-time owner dashboard showing surveys, bookings and check-ins and check-outs, so owners could follow their property without contacting the team. Owner satisfaction rose by 10%.",
          "Supply growth for exclusive kos, aimed at more new leads and lower room churn.",
        ],
      },
      {
        heading: "Context",
        body: "By April 2025 Singgahsini managed more than 20,000 rooms across Greater Jakarta, Bandung, Surabaya, Yogyakarta, Semarang and Solo, with 40 to 50 new properties joining each month (Warta Ekonomi).",
      },
    ],
    links: [{ label: "About Singgahsini →", href: "https://mamikos.com/info/alasan-kos-anda-perlu-bergabung-dengan-singgahsini/" }],
  },
];

