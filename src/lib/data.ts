export const highlights = [
  {
    value: "−80%",
    label: "disbursement cost, Mekari partner platform",
  },
  {
    value: "47",
    label: "sprints shipped with an AI team, Dango Board",
  },
  {
    value: "800K",
    label: "approved payment transactions a month, Bersama Pay at Artajasa",
  },
];

export const aboutCards = [
  {
    icon: "0→1",
    title: "0→1 Products",
    desc: "Built platform products from scratch, including partner and leads-management systems.",
  },
  {
    icon: "⇄",
    title: "Stakeholder Alignment",
    desc: "Worked directly with executives, engineering, and cross-functional teams to ship with clarity.",
  },
  {
    icon: "%",
    title: "Data-Driven Decisions",
    desc: "Defined success metrics and monitored performance to keep products accountable to outcomes.",
  },
  {
    icon: "a.",
    iconColor: "maroon",
    title: "Founder Experience",
    desc: "Ran Aksene end-to-end — operations, partnerships, and performance marketing.",
  },
];

export const chapters = [
  {
    num: "01",
    title: "The Hustle",
    desc: "Selling Harry Potter wands in fan forums at 10; snacks, flash drives and reselling through school — business as a tool for empowerment.",
  },
  {
    num: "02",
    title: "The Scholar",
    desc: "Into ITB on an 80% scholarship through family hardship; six scholarships later, an exchange semester at Chonnam National University, Korea.",
  },
  {
    num: "03",
    title: "The PM",
    desc: "Product roles since 2020: intern at Agate, tiket.com & Tokopedia; APM at GoTo & Klikoo; PM at Mekari, Mamikos, Paragon and now Artajasa — always bridging business and engineering.",
  },
  {
    num: "04",
    title: "The Founder",
    desc: "Aksene, a fashion label run with PM discipline; now Hey Dango, where a crew of AI teammates builds Dango Board and Dango Studio alongside me.",
  },
  {
    num: "05",
    title: "What's Next",
    dark: true,
    desc: "Leading payment products for Nusacita at Artajasa, growing Hey Dango, and heading to graduate study as an LPDP awardee — always up for a conversation about technology that democratizes opportunity.",
    link: { href: "#contact", label: "Let's talk." },
  },
];

export type DotStyle = "current" | "hollow" | "maroon" | "muted";

export const experience: {
  years: string;
  dot: DotStyle;
  short?: boolean;
  maroon?: boolean;
  company: string;
  location: string;
  role: string;
  roleMaroon?: boolean;
  desc: string;
  link?: { href: string; label: string };
}[] = [
  {
    years: "Aug 2026 — now",
    dot: "current",
    company: "Artajasa · Nusacita",
    location: "Tangerang Selatan",
    role: "Business Owner, seconded to Nusacita as Product Manager · prev. PM, Managed Services",
    desc: "Made permanent in my fourth month and seconded to Nusacita, Artajasa's subsidiary, to lead its Payment Gateway, Nusabill and QRIS Merchant products: the 2027 roadmap (a master PRD and 7 epic PRDs) and a phased plan to close 10 architecture gaps. Before that I ran Bersama Pay, Artajasa's payment gateway for a Tier-1 telco's digital channels — about 800K approved transactions a month across 15 channels and 7 routing partners.",
  },
  {
    years: "Feb 2026 — now",
    dot: "current",
    company: "Outlier",
    location: "San Francisco (remote)",
    role: "AI Model Trainer (freelance)",
    desc: "Improving Gen-AI models through high-quality training data — annotating, evaluating and aligning model outputs with user expectations.",
  },
  {
    years: "2026 — now",
    dot: "current",
    company: "Hey Dango",
    location: "Remote",
    role: "Founder & Product Lead — Dango Board, Dango Studio",
    desc: "Building Hey Dango's products with a crew of AI teammates: Dango Board, a board where AI teammates plan, build and ship (47 sprints, v3.8), and Dango Studio, an AI content team (v0.6). Live at heydango.com.",
    link: { href: "/projects", label: "See the case studies →" },
  },
  {
    years: "2025",
    dot: "hollow",
    company: "Paragon Technology and Innovation",
    location: "Jakarta",
    role: "Technology Solutions Executive — Area Channel Business Squad",
    desc: "Owned Sagitarius, Paragon's sell-out data platform covering 200+ outlets, and the roadmap for Paraworkflow, which streamlined store service requests and cut turnaround time; ran Tradee and Paragon FYP from project charter to go-live.",
  },
  {
    years: "2024 — 25",
    dot: "hollow",
    company: "Mamikos",
    location: "Jakarta",
    role: "Product Manager & Supply Lead",
    desc: '“Owner Canvassing" lifted owner engagement 15% in a quarter; real-time owner dashboard raised satisfaction 10%.',
  },
  {
    years: "2023 — 25",
    dot: "maroon",
    maroon: true,
    company: "Aksene",
    location: "Bandung",
    role: "Founder — Business, Partnership & Operations",
    roleMaroon: true,
    desc: "Built and ran a clothing brand made by home-based tailors in Bandung: e-commerce on Shopee & TikTok Shop, campaign ops on Meta. −64.8% ad cost, +71% revenue.",
    link: { href: "#aksene", label: "See the Aksene chapter ↓" },
  },
  {
    years: "2023 — 24",
    dot: "hollow",
    company: "Mekari",
    location: "Jakarta",
    role: "Product Manager — Platform (Leads Management)",
    desc: "Built the partner platform from scratch — referral, reseller and system-integrator flows. −78.6% disbursement time, −80% disbursement cost, +25% partner satisfaction.",
  },
  {
    years: "2023",
    dot: "hollow",
    company: "Pintar Ventura Group (Klikoo)",
    location: "Jakarta",
    role: "Associate Product Manager — Klikoo (B2B)",
    desc: "Led the roadmap for Klikoo, a B2B bill-payment and digital-goods platform serving thousands of small merchants; ran supplier integrations (PLN vouchers, prepaid/postpaid, mobile top-ups) and cut critical incident resolution time by 30%.",
  },
  {
    years: "2021 — 23",
    dot: "hollow",
    company: "GoTo Group (Tokopedia)",
    location: "Jakarta",
    role: "APM, Risk Management (Trust & Safety) · prev. PM Intern, Digital Goods B2B2C",
    desc: "Regulatory compliance and risk features (+10% engagement, −20% ops cost). As intern: 15+ client integrations, −25% onboarding time, 3.8Bn IDR TPV projection in 3 months.",
  },
  {
    years: "2020 — 21",
    dot: "muted",
    company: "Earlier internships",
    location: "Jakarta / Bandung",
    role: "Product, consulting & research",
    desc: "tiket.com (PM, 1 of 81 from 15,000+ applicants) · PwC Indonesia (core banking testing, 150+ test cases) · Accenture (integration architecture) · Central Bank of Indonesia (payment policy research) · RCTI+ (PM) · Agate International (PM, Levio).",
  },
  {
    years: "2020 — 21",
    dot: "muted",
    short: true,
    company: "Kabinet KM ITB — Anmategra",
    location: "Bandung",
    role: "Director General · Organizational leadership",
    desc: "Led a team of 25 to build ITB's centralized student database — roadmap, rollout and sustainability plans; collaborated with 80+ student units and 45 major associations, lifting participation 20%.",
  },
];

export const education = {
  primary: [
    {
      name: "Bandung Institute of Technology (ITB)",
      years: "2018 — 22",
      track: "B.Sc. Information System & Technology · GPA 3.34/4.0",
      desc: "Thesis: mobile interaction design for an integrated digital payment service — user research, UI design and usability testing. Top-30 finalist, Compfest 12 Startup Academy.",
      tags: [
        "Bank Indonesia Scholarship",
        "Astra1st Awardee",
        "PPA Grantee",
        "BRI Scholarship",
      ],
    },
    {
      name: "Chonnam National University",
      years: "2022",
      track: "Exchange · Industrial Engineering & Mgmt · GPA 3.81/4.5",
      desc: "Semester in Gwangju, South Korea. AR/VR Lab research assistant; Korean language coursework.",
      tags: ["AIMS Scholarship", "SNS Scholarship"],
    },
  ],
  highSchool: {
    name: "SMA Negeri 1 Depok",
    years: "2015 — 18",
    track: "High School · Natural Sciences",
  },
};

export const volunteerFeatured = [
  {
    name: "Kabinet KM ITB — Anmategra",
    years: "2020 — 21",
    role: "Director General",
    desc: "Led 25 staff building ITB's centralized student database; partnered with 80+ student units and 45 major associations.",
    link: { href: "#work", label: "Also on the timeline ↑" },
  },
  {
    name: "Internnet Indonesia",
    years: "Mentor",
    role: "Mentor — Product Path · 2021 — 23",
    desc: "Mentored 10 mentees over 2+ years on breaking into and growing in product management.",
  },
  {
    name: "TurunTangan",
    years: "2018 — 19",
    role: "Program Staff — Selasar Imaji",
    desc: "Compiled the program curriculum and ran community programs for children of the Rusunawa Cingised community.",
  },
];

export const volunteerGroups = [
  {
    label: "Mentoring & Teaching",
    items: [
      { role: "Mentor", where: "Skill Up · 2021 — 22" },
      {
        role: "Assistant Lecturer",
        where: "Human-Computer Interaction — STEI ITB · 2021 — 22",
      },
      { role: "Assistant Lecturer", where: "Embedded Systems — STEI ITB · 2021" },
      { role: "Assistant Lecturer", where: "Intro to Computation — ITB · 2019" },
      {
        role: "Trainer",
        where: "SSDK/SMPE 2019 — trained 49 freshmen on the 7 Habits · 2019 — 20",
      },
      { role: "Mentor", where: "OSKM ITB 2019" },
    ],
  },
  {
    label: "Campus Leadership",
    items: [
      { role: "Project Officer of Jobfair", where: "Parade Wisuda April ITB 2020" },
      {
        role: "Secretary General",
        where: "Sekolah Lapangan — Aku Masuk ITB 2020",
      },
      { role: "Disciplinary Commission", where: "HMIF Election 2019" },
      {
        role: "Head of Public Relations",
        where: "STEI ITB 2018 · 2018 — 19",
      },
      { role: "PIC", where: "STEI 2018 Leader Election" },
      {
        role: "HR Officer",
        where: "Kabinet KM ITB — Olim X, ITB InMove & Parade Wisuda · 2018 — 19",
      },
      { role: "Diseminator & Field Officer", where: "Aku Masuk ITB 2019" },
    ],
  },
  {
    label: "High School — SMA N 1 Depok",
    items: [
      {
        role: "President",
        where: "Student Representative Assembly — led 30 members · 2016 — 17",
      },
      {
        role: "Vice President IV",
        where: "Student Representative Assembly · 2015 — 16",
      },
      {
        role: "Head of Publication, Design & Documentation",
        where: "Paras 1437H: Nebula · 2016",
      },
      { role: "PIC of 10th Grader Bazaar", where: "AKSI 39 Athalaster · 2015 — 16" },
    ],
  },
];

export const skills: { label: string; content: string; tools?: boolean }[] = [
  {
    label: "Product",
    content:
      "Product discovery & roadmapping · PRDs & user stories · Stakeholder management · Usability testing · Data-driven prioritization",
  },
  {
    label: "Technical",
    tools: true,
    content: "API management · marketplace ads · AI-assisted development",
  },
  {
    label: "Languages, Certs & Awards",
    content:
      "Indonesian (native) · English (IELTS Academic 7.0) · Korean & Arabic (elementary) · LPDP Scholarship Awardee 2026 · Product Management First Steps · KET (ESOL)",
  },
];
