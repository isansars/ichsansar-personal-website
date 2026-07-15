export type ProjectMetric = { value: string; label: string };
export type ProjectSection = { heading: string; body: string; list?: string[] };
export type ProjectLink = { label: string; href: string; download?: string };

export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  tags: string[];
  summary: string;
  coverKind: "mywallet";
  /** Real product screenshot to display inside the phone frame. Falls back to a CSS-drawn approximation when omitted. */
  coverImage?: string;
  palette: { primary: string; secondary: string; tertiary: string; quaternary: string };
  metrics: ProjectMetric[];
  sections: ProjectSection[];
  links: ProjectLink[];
};

export const projects: Project[] = [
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
