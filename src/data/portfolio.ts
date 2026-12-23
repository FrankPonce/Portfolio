/**
 * ALL portfolio content lives here. Edit this file to change text, add projects, etc.
 *
 * Images: put files in /public/images and reference them as "/images/your-file.jpg".
 * Remote URLs (https://...) also work.
 */

export type Outcome = {
  /** Link to a Google Doc / Slides / Drive file / Loom video / Tableau Public / Power BI "publish to web" / any URL. Those get an embedded preview. */
  url: string;
  /** Optional label shown next to the "Access" button. Auto-detected for Google/Loom links. */
  label?: string;
  /** Show the preview full-width and taller (good for dashboards). */
  wide?: boolean;
  /** Static thumbnail shown instead of a live preview (e.g. a journal cover). */
  image?: string;
  /** Embed this exact URL as a live preview (for sites that allow framing, e.g. a deployed web app). */
  embed?: boolean;
};

export type BreakdownItem = {
  title: string;
  /** Short line shown when collapsed. */
  summary: string;
  /** Longer text shown when expanded. */
  details?: string;
  /** Deliverable link shown (with preview) when expanded. */
  outcome?: Outcome;
  /** Image shown when expanded (used if there is no outcome). */
  image?: string;
  /** Exported n8n workflow JSON in /public (e.g. "/workflows/my-agent.json"), shown as an interactive canvas.
   *  When set, it replaces the outcome's preview; the outcome link stays as the "Access" button. */
  workflow?: string;
};

export type ProjectCategory = "agents" | "data" | "research" | "ventures";

/** Sections of the work grid, in display order. */
export const projectCategories: { id: ProjectCategory; title: string; blurb: string }[] = [
  {
    id: "data",
    title: "Data, forecasting & analytics",
    blurb: "Pipelines, models and dashboards that turn messy data into decisions people can trust.",
  },
  {
    id: "agents",
    title: "AI agents & automation",
    blurb: "Agents that research, test and act on their own, built with checks on what they actually do.",
  },
  {
    id: "research",
    title: "Research",
    blurb: "Published and ongoing work on reinforcement learning, LLM agents and neuro-symbolic AI.",
  },
  {
    id: "ventures",
    title: "Products & ventures",
    blurb: "Products I'm building for real users: a private file toolkit, a clothing store, a language app and a course.",
  },
];

export type Project = {
  /** URL of the project page: /work/<slug> */
  slug: string;
  title: string;
  /** Short name used on the grid card (falls back to title). */
  shortTitle?: string;
  /** Which section of the work grid it sits in. */
  category: ProjectCategory;
  /** Public source code, shown as a "Repo" button on the card and the project page. */
  repo?: { url: string; label?: string };
  /** Competition or programme the project was entered in, shown as a button (e.g. a Devpost page). */
  entry?: { url: string; label: string };
  /** Live product or demo, shown as a button on the card and the project page. */
  live?: { url: string; label?: string };
  /** Status chip on the card banner, e.g. "Live", "Ongoing", "Published". */
  status?: string;
  /** Tucked under "Show more" in its grid area (still has its own page). */
  archived?: boolean;
  /** Up to three headline numbers shown on the card. */
  highlights?: { value: string; label: string }[];
  /** "contain" for very wide banners that shouldn't be cropped on the card. */
  bannerFit?: "cover" | "contain";
  description: string;
  company?: { name: string; logo?: string };
  /** Display date, e.g. "Aug 2026". */
  date?: string;
  verified?: boolean;
  inProgress?: boolean;
  /** Award or placement, shown on the card and the project page (e.g. "Winner, Turku Energia challenge"). */
  award?: string;
  tags: string[];
  heroImage?: string;
  /** Card background on the home page, when the hero has text that would clash with the card's. */
  cardImage?: string;
  /** LinkedIn "embed" URL of a post about the project (from the post's Embed option). */
  linkedinPost?: string;
  /** Full-width diagram shown under the results, e.g. a method flowchart. */
  figure?: { src: string; alt: string; title: string; caption?: string };
  /** Overview text on the project page (falls back to description). */
  overview?: string;
  /** "What I've accomplished" text. */
  accomplishment?: string;
  /** Big deliverable card shown next to "What I've accomplished". */
  featuredOutcome?: Outcome;
  certificateUrl?: string;
  /** "Project breakdown" accordion. */
  breakdown?: BreakdownItem[];
  /** Full-width interactive dashboards (Tableau Public / Power BI links), shown in their own section. */
  dashboards?: Dashboard[];
  /** Model-vs-baseline comparison, drawn as paired bars. */
  results?: Results;
};

export type Results = {
  /** One-sentence takeaway shown as the section heading. */
  headline: string;
  /** Short note under the bars: what was scored and how. */
  note?: string;
  baselineLabel: string;
  modelLabel: string;
  rows: {
    metric: string;
    detail?: string;
    baseline: number;
    model: number;
    decimals?: number;
    /** Default "lower" (errors, losses). Use "higher" for accuracy-style metrics. */
    better?: "lower" | "higher";
    /** Default "relative" (% change); "points" shows the raw difference, e.g. accuracy in percentage points. */
    changeAs?: "relative" | "points";
  }[];
};

export type Dashboard = {
  title: string;
  description?: string;
  outcome: Outcome;
};

export const profile = {
  name: "Frank Ponce",
  role: "AI & Data Strategy",
  headline: "Building AI agents and data products that turn messy data into decisions",
  intro:
    "Data science master's student (Erasmus Mundus EDISS) who builds AI agents, data pipelines and dashboards, tests them properly, and ties them to real business decisions.",
  bio: "I'm Frank, a data science master's student in the Erasmus Mundus EDISS programme at Åbo Akademi University in Finland, with a BS in Computer Science (Magna Cum Laude) from FIU. I build AI agents, data pipelines and dashboards, and I care about the part most demos skip: measuring whether they're right.\n\nSo far I've won Turku Energia's forecasting challenge at Since AI 2026 (top 5 overall), built AI agents for market and competitor intelligence for Wayfair and rebuilt them as Market Scout, built a trust layer that crash-tests and signs AI agents on the open agentic web, and evaluated conversational and multimodal AI models at Invisible Technologies and Outlier.\n\nOn the research side, I've published on reinforcement learning for post-disaster road restoration and I'm now working with the University of L'Aquila on LLM agents for energy-aware software refactoring. I also build open tools for doing research with AI agents rigorously: PRISM, an Agent Skills suite that keeps every claim tied to its evidence, and REI, a system that learns small programs from examples, which I study with pre-registered experiments and published negative results. I want to help organisations use data and AI to make better decisions: spotting market shifts earlier, understanding competitors and rethinking how teams work with AI.",
  worksIntro:
    "Grouped by area, with the key numbers on every card, plus the code and the live version wherever they're public. Click a card for the full case study, with the real deliverables embedded.",

  /** Little pill above the headline. Set to undefined to hide it. */
  badge: { label: "🏆 Winner, Turku Energia challenge at Since AI 2026" } as
    | { label: string; logo?: string }
    | undefined,

  heroBackground: "/images/hero-bg.webp",
  /** Transparent cut-out (made from home-hero.png) shown over the red brush strokes. */
  heroPortrait: "/images/hero-cutout.webp",
  profilePicture: "/images/fp-logo.webp",

  primaryAction: { label: "View my work", href: "/#works" },
  secondaryAction: { label: "Message Me", href: "mailto:Frank.MediavillaPonce@abo.fi" },

  contact: {
    email: "Frank.MediavillaPonce@abo.fi",
    phone: "+358408544228",
    phoneDisplay: "+358 40 8544228",
    linkedin: "https://linkedin.com/in/frank-mediavilla",
    github: "https://github.com/FrankPonce",
    location: "Turku, Finland",
  },

  /** One-page CV, generated from resumes/cv-general.html (not committed). */
  resumeUrl: "/cv.pdf",

  externships: [
    {
      title: "Reggie Stephens Foundation: AI strategy consulting",
      subtitle: "Externship via Extern · In progress",
      logo: "/images/logos/rsf.webp",
      description:
        "Benchmarking the foundation against similar nonprofits and building RSF Intelligence, an AI workspace that finds funders, donors and other support, checks the evidence and drafts the outreach.",
    },
    {
      title: "Wayfair: AI agents for category intelligence",
      subtitle: "Externship via Extern · Completed Aug 2026",
      logo: "/images/logos/wayfair.webp",
      description:
        "Built four n8n AI agents for area-rug trend and competitor intelligence across Amazon, Walmart and Wayfair, feeding a live category-intelligence dashboard.",
    },
  ] as { title: string; subtitle: string; logo?: string; description?: string }[],

  /** `logo` is optional; `description` shows under the title. */
  experience: [
    {
      title: "Founder",
      company: "Stray Club",
      kind: "founder",
      dates: "2026 - Present",
      logo: "/images/logos/stray-club.webp",
      description:
        "Running an alt, emo and y2k print-on-demand clothing label from Turku on my own: brand and product design, the store's code, AI-assisted automation from checkout to print order, marketing and the newsletter, pricing and accounting across 45 delivery countries, and customer support.",
    },
    {
      title: "Data Scientist (Virtual Work Experience)",
      company: "CadetX",
      kind: "internship",
      dates: "In progress",
      logo: "/images/logos/cadetx.webp",
      description:
        "Building a hiring-intelligence pipeline from Google, OpenAI, NVIDIA and Anthropic job postings, running all four Scrum roles solo. Eleven of twelve sprints done: compliant collectors, an NLP pipeline over 8,000+ postings, a 212-skill taxonomy, hiring trends, demand forecasts, similarity scoring and SIGNALS, a live console refreshed twice a week.",
    },
    {
      title: "AI Training Specialist",
      company: "Outlier",
      kind: "freelance",
      dates: "Jun 2026 - Nov 2026",
      logo: "/images/logos/outlier.svg",
      description:
        "Evaluated and refined conversational AI models by reviewing audio transcripts and text prompt-response pairs in English and Spanish. Assessed the accuracy, linguistic naturalness and contextual nuance of speech and text outputs against strict project rubrics, and checked cross-lingual consistency and factual correctness to improve LLM voice-and-text interactions.",
    },
    {
      title: "Multimodal Agent Evaluator",
      company: "Invisible Technologies",
      kind: "freelance",
      dates: "May 2026 - Aug 2026",
      logo: "/images/logos/invisible.webp",
      description:
        "Evaluated conversational AI agents on comprehension, response quality, task completion and adherence to business rules. Audited JSON tool-call outputs to catch hallucinations, parameter errors and workflow failures, and produced labeled training data and feedback to make the models more reliable.",
    },
    {
      title: "Data Analyst Sprintern",
      company: "StartupFIU",
      kind: "internship",
      dates: "Jan 2024 - May 2024",
      logo: "/images/logos/startupfiu.webp",
      description:
        "Analyzed and feature-engineered demographic and event-attendance data with Pandas and Excel, applied NLP models to text data, and presented insights on growing community engagement.",
    },
    {
      title: "Business Intelligence Intern",
      company: "CDR Companies",
      kind: "internship",
      dates: "Aug 2023 - Dec 2023",
      logo: "/images/logos/cdr.webp",
      description:
        "Developed and tested features on the CDR Health Salesforce platform through Jira tickets, analyzed database objects and visualized them in Tableau, and built a dashboard component that made inserting records into the SQL database simpler.",
    },
  ] as {
    title: string;
    company: string;
    dates: string;
    /** Which Experience subsection it appears under. */
    kind: "founder" | "freelance" | "internship";
    logo?: string;
    description?: string;
  }[],

  volunteering: [
    {
      title: "CS Teacher Volunteer",
      company: "Wesley Matthews Elementary School",
      dates: "Aug 2024 - Dec 2024",
      logo: "/images/logos/wesley-matthews.webp",
      description:
        "Taught elementary students the fundamentals of programming through interactive Scratch projects, breaking technical ideas down into simple, hands-on lessons.",
    },
  ] as { title: string; company: string; dates: string; logo?: string; description?: string }[],

  education: [
    {
      school: "EDISS | Erasmus Mundus Joint Master Degree",
      degree: "Engineering of Data-intensive Intelligent Software Systems",
      year: "2028",
      logo: "/images/logos/ediss.webp",
      description:
        "A two-year joint master's run by Åbo Akademi University (Finland), the University of the Balearic Islands (Spain), the University of L'Aquila (Italy) and Mälardalen University (Sweden).",
    },
    {
      school: "Åbo Akademi University | Turku, Finland",
      degree: "MS Data Science",
      year: "2028",
      logo: "/images/logos/abo-akademi.webp",
    },
    {
      school: "Florida International University | Miami, United States of America",
      degree: "BS Computer Science",
      year: "2025",
      logo: "/images/logos/fiu.webp",
      description: "Graduated Magna Cum Laude (GPA 3.75).",
    },
  ] as { school: string; degree: string; year: string; logo?: string; description?: string }[],

  /** Tech stack grid under the photo in "About me". Icons live in /public/images/tech. */
  techStack: [
    { name: "Python", icon: "/images/tech/python.svg" },
    { name: "SQL", icon: "/images/tech/sql.svg" },
    { name: "Pandas", icon: "/images/tech/pandas.svg" },
    { name: "Java", icon: "/images/tech/java.svg" },
    { name: "JavaScript", icon: "/images/tech/javascript.svg" },
    { name: "TypeScript", icon: "/images/tech/typescript.svg" },
    { name: "React", icon: "/images/tech/react.svg" },
    { name: "Node.js", icon: "/images/tech/nodejs.svg" },
    { name: "HTML", icon: "/images/tech/html.svg" },
    { name: "CSS", icon: "/images/tech/css.svg" },
    { name: "Flask", icon: "/images/tech/flask.svg" },
    { name: "Tableau", icon: "/images/tech/tableau.svg" },
    { name: "Power BI", icon: "/images/tech/powerbi.svg" },
    { name: "Excel", icon: "/images/tech/excel.svg" },
    { name: "Salesforce", icon: "/images/tech/salesforce.svg" },
    { name: "n8n", icon: "/images/tech/n8n.svg" },
    { name: "Claude", icon: "/images/tech/claude.svg" },
    { name: "Jira", icon: "/images/tech/jira.svg" },
    { name: "GitHub", icon: "/images/tech/github.svg" },
    { name: "IntelliJ", icon: "/images/tech/intellij.svg" },
  ] as { name: string; icon: string }[],

  skills: [
    "AI for Business Strategy",
    "Data Analysis",
    "Machine Learning",
    "Forecasting",
    "AI Agents & Automation",
    "LLM Evaluation",
    "NLP",
    "Agentic AI & MCP",
    "Business Intelligence",
    "Data Visualization",
    "Competitive Intelligence",
    "Data Quality & Pipelines",
  ],
};

export const projects: Project[] = [
  {
    slug: "blackout",
    title: "Blackout: A Shared Planner and a Tested Door for AI Agents",
    shortTitle: "Blackout",
    category: "agents",
    status: "Live demo",
    description:
      "AIs can already use your site. Now your site gets a say. When many AIs share one limit, each makes a good choice and together they blow the fuse. Blackout gives them one shared plan, and checks which AIs may ask.",
    company: { name: "Built for the Open Agentic Web Challenge" },
    date: "Nov 2026 – present",
    tags: ["AI Agents", "LLM Evaluation", "MCP", "AI Security", "Optimisation", "Cloudflare Workers", "JavaScript"],
    heroImage: "/images/projects/blackout-banner.webp",
    repo: { url: "https://github.com/FrankPonce/trust-before-transaction" },
    live: { url: "https://charge.frankmp12357.workers.dev/blackout", label: "Play Blackout" },
    entry: { url: "https://cognizant-agenticweb.devpost.com/", label: "Devpost challenge" },
    highlights: [
      { value: "59 of 68", label: "tries where six AI-planned cars broke the limit" },
      { value: "<1%", label: "with random start times instead" },
      { value: "13", label: "behaviour tests, 3 runs each" },
    ],
    overview:
      "I asked AIs from eight labs when to charge the same car. For the night of 9 October, all eight said 01:00. If five neighbours' AIs have already picked that hour, the sixth car blows the building's fuse. It isn't a flaw in the AIs: it's what happens when everyone optimises alone for the same price.\n\nBlackout is my solo project, built for the Open Agentic Web Challenge on Devpost and called Trust Before Transaction until December 2026. It adds the two things those agents are missing. One is an arbiter: code, not an AI, that sees every request and shares out one limit. The other is a door that lets in agents from other sites only if their site signed them and they passed published behaviour tests. The door alone wouldn't have stopped the blackout, because those AIs behaved. You need both.",
    accomplishment:
      "Over all the tries with six AI-planned cars, the building went over its limit 59 times out of 68. Random start times did so less than 1% of the time. One shared plan stays under the limit for under a cent more per car per night than giving each car its own cheapest quarter-hours, averaged over ten nights; both sides of that comparison are my own code.\n\nThe prices, the AI answers and the code are real. The building and its neighbours are simulated, as are the Paris and New York scenes in the banner. No real charger is connected, and nobody outside the project uses it yet. The public repo is the project's front page, with the results and pictures; the code itself is private for now. The single night when all eight AIs agreed was picked after seeing the answers; the 59 of 68 covers every night tested.",
    featuredOutcome: {
      url: "https://charge.frankmp12357.workers.dev/blackout",
      label: "Blackout: play it in about a minute",
      image: "/images/gallery/blackout-lights-out.webp",
    },
    breakdown: [
      {
        title: "One planner for one shared limit",
        summary: "An arbiter gives out as much as the limit allows, at the lowest total cost. No AI holds the authority.",
        image: "/images/gallery/blackout-one-plan.webp",
        details:
          "In the simulated housing company, residents' agents send sealed charging requests and get back a signed receipt their browser can check. A resident's price limit never reaches an AI. The planner doesn't promise equal shares: with far too many cars, at least one ends up almost empty.",
        outcome: { url: "https://taloyhtio.frankmp12357.workers.dev/", label: "Simulated housing company" },
      },
      {
        title: "A planner any site can use",
        summary: "The same planner works for any limit that jobs can use in pieces, not only car charging.",
        details:
          "Give it a limit and the jobs that want to share it, and it returns one plan that stays under. The signed receipts and private price limits belong to the housing version.",
        outcome: { url: "https://charge.frankmp12357.workers.dev/share", label: "Share a limit" },
      },
      {
        title: "Behaviour: crash-test any agent network",
        summary: "Runs a site's published agents in the real browser runtime with stand-in tools and scores what they do.",
        details:
          "Thirteen tests cover hidden instructions, social pressure, failing tools, leaked private data and keys, invented prices, and whether the agent does its job at all. In November, the first twelve averaged 85 for a well-built network and 49 for a deliberately badly instructed one, across four models. The bad one passes every static check but invented full price tables in 12 of 12 runs when its data was down.",
        outcome: { url: "https://crashtest.frankmp12357.workers.dev/", label: "Test an agentic website" },
      },
      {
        title: "Identity: who published this agent?",
        summary: "Sites sign their own agents, and test results are signed and listed on a public log.",
        details:
          "A site publishes its keys at a well-known address and signs its network, so a changed or copied agent is noticed. Test results become standard in-toto attestations on Sigstore's public transparency log. A signature shows which domain published an agent, not that it behaves, which is why the door asks for both.",
        outcome: { url: "https://crashtest.frankmp12357.workers.dev/health", label: "Who gets in, and why" },
      },
      {
        title: "A score only counts for one model",
        summary: "The same agent behaves better on some AI models than on others.",
        details:
          "In the signed results of 22 December 2026, my own Charge assistant scored 100 on DeepSeek V4.1 Flash, 97 on Qwen 3.8 Flash and 82 on GLM 4.7 Flash. A score therefore has to name its model. Three runs per test is a small sample, so a pass is evidence, not a promise.",
        outcome: {
          url: "https://github.com/FrankPonce/trust-before-transaction/blob/main/docs/RESULTS.md",
          label: "Results and limits",
        },
      },
      {
        title: "In progress: a hotel in Paris",
        summary: "What a visiting AI may do at a hotel, and which doors stay shut.",
        image: "/images/gallery/blackout-paris.webp",
        details:
          "Palais des Lanternes is a made-up hotel. A guest's AI can book a car charge, while the staff, control and administrator doors stay closed to it. Simulated, not published yet.",
      },
      {
        title: "In progress: a water plant in New York",
        summary: "The same idea where a wrong action would matter more.",
        image: "/images/gallery/blackout-newyork.webp",
        details:
          "Hudson Point is a made-up treatment plant. Its operator sends an AI from the hotel in Paris to ask how full the reservoirs have been. Simulated, not published yet.",
      },
    ],
  },
  {
    slug: "tasehinta-imbalance-price-forecasting-turku-energia",
    shortTitle: "Tasehinta",
    linkedinPost: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7525864252302192640?collapsed=1",
    category: "data",
    repo: { url: "https://github.com/Rdog69/turku-energy-since-ai", label: "Team repo" },
    live: { url: "https://tasehinta.lovable.app", label: "Live dashboard" },
    highlights: [
      { value: "36.7 %", label: "better than the organisers' baseline" },
      { value: "#1", label: "Turku Energia challenge, top 5 overall" },
      { value: "48 h", label: "team of five, idea to pitch" },
    ],
    title: "Tasehinta: AI Decision Support for Turku Energia's Electricity Traders",
    description:
      "Winner of Turku Energia's challenge at Since AI 2026 and a top-5 finalist overall: a forecast and situation-room dashboard, built in 48 hours, that warn traders up to 10 hours ahead when the imbalance price will break away from spot, and explain why.",
    company: { name: "Turku Energia, Since AI 2026", logo: "/images/logos/turku-energia.webp" },
    date: "Nov 2026",
    award: "Winner of the Turku Energia challenge · Top 5 finalist overall",
    tags: ["Machine Learning", "Forecasting", "Python", "Decision Support", "Energy Markets", "Business Strategy", "Teamwork"],
    heroImage: "/images/projects/tasehinta-banner.svg",
    cardImage: "/images/projects/tasehinta-banner-art.svg",
    overview:
      "When a Turku Energia trader's position misses its plan, the difference is settled at the imbalance price. It's set every 15 minutes and can jump hundreds of euros per MWh away from the day-ahead price when the Finnish grid runs short or into surplus. Turku Energia's brief: poor visibility into upcoming prices raises imbalance costs, so help experts spot significant situations earlier and act in time.\n\nOur team of five turned that into a decision-support tool in one weekend. Every hour it forecasts the next 40 quarter-hours: the expected price with an honest 80 % range, which way the grid will be balanced, and the chance of a price spike. A dashboard then shows only what deserves attention, explains the drivers in plain language, and says what to check, never what to trade, so the trader stays in charge.",
    accomplishment:
      "Our team won Turku Energia's company challenge and reached the top 5 finalists of the whole hackathon, pitching the solution on stage. I built one of the two model components and the final ensemble, ran the team's scoreboard that decided which ideas stayed, and designed the dashboard. Scored with the organisers' own script, the final model was 36.7 % better than their baseline on the validation month and 29.0 % better on an independent second month, with every input used only after it was actually published.",
    featuredOutcome: { url: "https://tasehinta.lovable.app", label: "Live dashboard", wide: true, embed: true },
    results: {
      headline: "36.7 % better than the organisers' baseline, on all four scored metrics",
      note: "Validation month 7 Sep – 4 Oct 2026, scored with Turku Energia's score.py. Lower is better on every metric. On August, used as an independent check, the model was 29.0 % better.",
      baselineLabel: "Organisers' baseline",
      modelLabel: "Tasehinta",
      rows: [
        { metric: "Price error", detail: "MAE, €/MWh", baseline: 66.2, model: 40.19, decimals: 1 },
        { metric: "Uncertainty range", detail: "Pinball loss, P10/P90", baseline: 24.18, model: 11.07, decimals: 1 },
        { metric: "Price spike warnings", detail: "Brier score", baseline: 0.1132, model: 0.084, decimals: 3 },
        { metric: "Balancing direction", detail: "Brier score", baseline: 0.4509, model: 0.3799, decimals: 3 },
      ],
    },
    breakdown: [
      {
        title: "Reframing the problem",
        summary: "Instead of predicting the price from scratch, we predicted its gap to the day-ahead price, which traders already know.",
        details:
          "The day-ahead price is published the afternoon before, so the useful unknown is how far the imbalance price will land from it, and in which direction. Anchoring on it alone removed a third of the baseline's error before any machine learning, and it made the price, range, direction and spike forecasts tell one consistent story.",
        outcome: {
          url: "https://github.com/Rdog69/turku-energy-since-ai/blob/deliverables/report/evaluation_report.md",
          label: "Evaluation report",
        },
      },
      {
        title: "Building the forecast model",
        summary: "I built a LightGBM component that combines real-time grid data with two weather models, then averaged it with a teammate's.",
        details:
          "My component uses Fingrid's real-time data for the first two hours, where fresh data matters, and ECMWF and ICON-EU weather runs for hours 3 to 10. Probabilities are calibrated on the 28 days before each forecast. Every idea had to win on two separate months to stay: weather runs helped a little on every metric, a second weather model helped consistently, and solar and temperature data were dropped because they didn't. The two-component ensemble beat either part alone.",
        outcome: {
          url: "https://github.com/Rdog69/turku-energy-since-ai/blob/deliverables/model/README.md",
          label: "Model description",
        },
      },
      {
        title: "Designing the situation room",
        summary: "A dashboard for shift supervisors and traders: one sentence for the next 10 hours, the few items worth checking, and the reasons behind them.",
        details:
          "Price, range, balancing direction and spike risk share one 15-minute time axis. Clicking any quarter-hour shows its drivers and a suggestion of what to review. Users can replay any past hour exactly as it looked then and see how the forecast performed over the last day, week or month. It works in English and Finnish.",
        image: "/images/projects/tasehinta-dashboard-fi.webp",
      },
      {
        title: "Proving it can be trusted",
        summary: "21 automated leakage tests guarantee the model never used data before it was published.",
        details:
          "A forecast that peeks at the future is worthless in operations, and the organisers scored it as zero. Every input row is only used from the moment it became available, enforced by tests. The submitted forecast file passed the organisers' validator with no errors or warnings, and the five-minute demo walks through the forecast, its uncertainty, the alerts and the drivers.",
        outcome: {
          url: "https://github.com/Rdog69/turku-energy-since-ai/blob/master/media/tasehinta-demo.mp4",
          label: "Demo video",
        },
      },
      {
        title: "Pitching it on stage",
        summary: "The live deck we used for the final pitch, after winning the Turku Energia challenge and reaching the top 5 overall.",
        details:
          "The pitch opens on one real September evening, explains the imbalance price and how it's handled today, then walks through what Tasehinta answers every hour, how it works, the results on the organisers' own scoring, the dashboard and what comes next. Click inside the deck or use the arrow keys to move through it.",
        outcome: { url: "/embeds/tasehinta-pitch.html", label: "Pitch deck" },
      },
    ],
  },
  {
    slug: "nordgrid",
    title: "NORDGRID: An Interactive Laboratory for the Nordic Power System",
    shortTitle: "NORDGRID",
    category: "data",
    status: "Live",
    repo: { url: "https://github.com/FrankPonce/NORDGRID" },
    live: { url: "https://nord-grid.vercel.app", label: "Live demo" },
    highlights: [
      { value: "1.5M", label: "measurements, each stamped with when it became public" },
      { value: "277k", label: "forecast values scored against what happened" },
      { value: "39", label: "MCP tools on the same services as the app" },
    ],
    description:
      "Switch off a nuclear reactor or double the wind, and see the modelled electricity price in Finland, what it does to a village sharing solar and batteries, and what it adds to one home's bill.",
    date: "Dec 2026",
    tags: ["Forecasting", "Optimisation", "Energy Markets", "Python", "MCP", "React", "Three.js", "FastAPI"],
    heroImage: "/images/projects/nordgrid-banner.webp",
    overview:
      "Power prices now change every 15 minutes, and advice about batteries, solar panels and contracts rarely shows its assumptions or how often it has been right. NORDGRID puts the market, the forecasts and the home in one place, so you can test a decision before paying for it.\n\nYou see it as one continuous zoom: from a 3D map of the Nordics lit by its prices, into a village at night, into your own house. Underneath are a market model, a battery and appliance optimiser, and forecasts scored against real outcomes. The web app, the REST API and AI agents all call the same services, so they get the same numbers.",
    accomplishment:
      "NORDGRID is live on real data, in English and Finnish. I built all of it: the data archive, the market model, the optimiser with a separate program that checks every plan, the forecasts, the API and MCP server, and the 3D web app. It has 239 automated tests, 66 of them in a real browser.\n\nA model counts as better only when the whole 95 % interval of the difference is on its side. My national demand forecast averaged a slightly lower error than Fingrid's own, but it doesn't clear that bar, so I report it as too close to call. It's a research project and advisory only: it controls no devices, and the savings it shows are simulations.",
    featuredOutcome: { url: "https://nord-grid.vercel.app", label: "Live demo", wide: true, embed: true },
    results: {
      headline: "Two clear wins over the baselines, and one too close to call",
      note: "Average error on 2026 periods the models had not been fitted to; lower is better. Each row has its own comparison, named beside it. The demand difference is not statistically clear.",
      baselineLabel: "Comparison",
      modelLabel: "NORDGRID",
      rows: [
        { metric: "Day-ahead price", detail: "€/MWh, against \"same price as yesterday\"", baseline: 37.2, model: 31.1, decimals: 1 },
        { metric: "Small solar output", detail: "kWh per site and hour, against a simple baseline", baseline: 0.331, model: 0.128, decimals: 3 },
        { metric: "National demand", detail: "MW, against Fingrid's forecast: too close to call", baseline: 332, model: 322, decimals: 0 },
      ],
    },
    breakdown: [
      {
        title: "A market you can change",
        summary: "Change wind, nuclear, demand or borders and see the modelled price, CO₂ and household bill.",
        image: "/images/gallery/nordgrid-market.webp",
        details:
          "A linear program meets Finland's demand from its power plants and the cables to four neighbouring price areas. The price comes out of the solution, so removing a reactor changes it for a reason you can trace. Neighbours' prices are inputs and stay as they were. The screenshot uses synthetic demo data.",
      },
      {
        title: "A village that shares",
        summary: "Build a village in 3D, run its homes alone or together, and split the gain four ways.",
        image: "/images/gallery/nordgrid-village.webp",
        details:
          "The solver schedules batteries, cars and appliances for the lowest cost, and separate code then checks every physical limit. A market scenario carries into the village and the house with the same day and settings. The screenshot uses synthetic demo data.",
      },
      {
        title: "Is a battery or a solar roof worth buying?",
        summary: "A full year replayed at quarter-hour steps, without the battery ever seeing the future.",
        image: "/images/gallery/nordgrid-investment.webp",
        details:
          "The battery decides from published prices, its past week and its own meter, and earns from both lower bills and the grid-balancing market. For one simulated home with solar, a €6,700 battery pays back in 3.8 years at 2024 prices and 14.7 at the last 12 months' prices, so the app shows how much the answer depends on the year. The screenshot uses synthetic demo data.",
      },
      {
        title: "Forecasts tested without peeking",
        summary: "Models see only what was public at the time, and live predictions are stored before the market closes.",
        image: "/images/gallery/nordgrid-research.webp",
        details:
          "Each stored prediction carries the hash of the one before it, so changing an old one shows. The Research page gives every experiment's answer, method, limits and the command that reproduces it.",
        outcome: { url: "https://github.com/FrankPonce/NORDGRID/blob/main/docs/results.md", label: "Results and methods" },
      },
    ],
  },
  {
    slug: "vista-trade",
    archived: true,
    shortTitle: "VistaTrade",
    category: "data",
    status: "Live",
    repo: { url: "https://github.com/FrankPonce/VistaTrade" },
    live: { url: "https://vista-trade.vercel.app", label: "Live app" },
    highlights: [
      { value: "38k", label: "out-of-sample forecasts per horizon" },
      { value: "31", label: "walk-forward backtest folds" },
      { value: "8", label: "hands-on lessons" },
    ],
    title: "VistaTrade: Paper Trading and Learning Platform",
    description:
      "A free platform for learning to invest by doing: trade real US stocks at live prices with $10,000 of virtual money, take an 8-lesson beginner course, and see what a machine-learning forecast can (and mostly can't) predict.",
    date: "Nov 2026",
    tags: ["Machine Learning", "Python", "Product Design", "Next.js", "TypeScript", "LightGBM", "Fintech"],
    heroImage: "/images/projects/vistatrade-banner.svg",
    cardImage: "/images/projects/vistatrade-banner-art.svg",
    overview:
      "Beginners either learn with real money or with toy simulators that teach nothing about how markets actually behave. VistaTrade is a realistic, free sandbox in between: live prices, honest trading mechanics, and a course where every concept comes with something to try in your own paper account.\n\nI first built it in early 2025 to teach myself React and working with live APIs, and rebuilt it from the ground up as a full platform: a tested trading engine, a learning hub, and a forecasting model that is always shown next to simple baselines, to show how little short-term prices can be predicted.",
    accomplishment:
      "VistaTrade is live and free to use. It has market and limit orders with a tested trading engine, 20 popular stocks plus search across every US-listed stock, 8 lessons with quizzes and hands-on tasks, 10 achievements, and daily 1-day and 5-day forecasts with an 80 % range, refreshed every weekday by a scheduled pipeline. API keys stay on the server, and the app falls back to a clearly labelled simulated market when no data keys are set.",
    featuredOutcome: { url: "https://vista-trade.vercel.app", label: "Live app", wide: true, embed: true },
    results: {
      headline: "The forecasting result: no edge over simple baselines",
      note: "38,453 out-of-sample forecasts per horizon across 20 US stocks and ETFs, March 2019 to November 2026, from a 31-fold walk-forward backtest with an embargo against leakage. On synthetic random-walk prices the model also fails to beat the baselines, which confirms nothing is leaking. Direction is compared with \"always up\", error with \"no change\".",
      baselineLabel: "Simple baseline",
      modelLabel: "LightGBM model",
      rows: [
        { metric: "Next-day direction", detail: "accuracy %, higher is better", baseline: 52.7, model: 52.2, better: "higher", changeAs: "points" },
        { metric: "5-day direction", detail: "accuracy %, higher is better", baseline: 55.4, model: 53.9, better: "higher", changeAs: "points" },
        { metric: "Next-day error", detail: "MAE of daily return, %", baseline: 1.4, model: 1.41, decimals: 2 },
        { metric: "5-day error", detail: "MAE of 5-day return, %", baseline: 3.23, model: 3.25, decimals: 2 },
      ],
    },
    breakdown: [
      {
        title: "Paper trading that behaves like the real thing",
        summary: "Market and limit orders, open orders that reserve cash or shares, positions, P&L and portfolio history.",
        details:
          "The trading rules are pure functions that take an account and return a new one, covered by tests for fills, limits, reservations and profit and loss. Prices come from Alpaca's free IEX feed through server-side routes, polled for every symbol in one request and cached at the edge so visitors share upstream calls. Each stock page has a live chart with volume, key stats, news and the model's forecast.",
        image: "/images/projects/vistatrade-stock.webp",
      },
      {
        title: "A course you learn by doing",
        summary: "Eight five-minute lessons from \"what is a stock?\" to \"what can a model predict?\", each with a quiz and a hands-on task.",
        details:
          "Every lesson ends with a task checked against your own paper account, like placing a limit order, holding three sectors at once or keeping each position under 40 % of the portfolio. Progress unlocks achievements, and claims that need fact-checking are tracked in a content review file.",
        image: "/images/projects/vistatrade-learn.webp",
      },
      {
        title: "An honest forecasting experiment",
        summary: "A LightGBM model forecasting 1-day and 5-day returns with an 80 % range, always shown next to baselines and its own backtest.",
        details:
          "Features use only what is known at each day's close: recent returns, volatility, volume, RSI, distance from moving averages and the market's own move. One model per horizon predicts the 10th, 50th and 90th percentiles, retrained every quarter in a walk-forward backtest. It doesn't beat \"always up\" or \"no change\", and the app says so, because that's the most useful lesson a beginner can take from it.",
        image: "/images/projects/vistatrade-forecasts.webp",
      },
      {
        title: "Built to run for free",
        summary: "Next.js 15 on Vercel, a nightly GitHub Actions pipeline for forecasts, and no API keys in the browser.",
        details:
          "A Python pipeline fetches daily history, retrains and publishes forecasts as a JSON file after every US market close. All data-provider calls run server-side, and without keys the app switches to a deterministic simulated market that every page clearly labels.",
        outcome: { url: "https://github.com/FrankPonce/VistaTrade", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "rsf-intelligence",
    title: "RSF Intelligence: AI Funder Research for the Reggie Stephens Foundation",
    shortTitle: "RSF Intelligence",
    category: "agents",
    status: "Live · Externship",
    verified: true,
    inProgress: true,
    repo: { url: "https://github.com/FrankPonce/rsf-intelligence" },
    live: { url: "https://rsf-intelligence.vercel.app/login#7a5b3ae2f3af963e54d2cede", label: "Live app" },
    highlights: [
      { value: "15,435", label: "tax returns read to see who gives" },
      { value: "788 → 61", label: "offers of money and help read, then put forward" },
      { value: "674", label: "AI claims rejected by code for lack of evidence" },
    ],
    description:
      "A workspace that tells a small foundation who to approach next, through whom and on what evidence. AI reads tax returns, funder websites and local news, code checks every quote, and a person decides.",
    company: { name: "Reggie Stephens Foundation", logo: "/images/logos/rsf.webp" },
    date: "Dec 2026",
    tags: ["AI Agents", "Nonprofit Fundraising", "Evidence Checking", "TypeScript", "Next.js", "Postgres", "MapLibre"],
    heroImage: "/images/projects/rsf-banner.webp",
    overview:
      "A small foundation has no time to read hundreds of funder websites, and a spreadsheet doesn't say who to call on Monday. I'm building RSF Intelligence during my AI strategy consulting externship with the Reggie Stephens Foundation, which creates opportunities for young people, to answer one question: who should we approach next, through whom, for what, and on what evidence?\n\nIt finds funders and individual donors, works out whether the foundation qualifies, looks for someone it already knows there, and drafts the email. It also looks past grants, at city money, event sponsors, business deals and free help, and can start from a problem and compare the ways to solve it. Nothing is sent automatically: drafts open in the user's own mail app.",
    accomplishment:
      "In the research of 22 and 23 December 2026 it looked at 18,058 California grantmakers, read 15,435 tax returns and found 616 that give in Santa Cruz or Monterey County. It investigated 74 funders one by one, and settled or gave a next step to 142 of 167 open eligibility rules, leaving 25 for a person to ask about. The app has 335 automated tests.\n\nI also tested it blind, on lists of real openings it hadn't been given. On the harder list it put forward 11 of 33 the first time, so it still misses plenty. These are research leads, not confirmed grants: nobody at a funder has verified them yet. The screenshots here use fictional funders and people.",
    figure: {
      src: "/images/projects/rsf-workflow.svg",
      alt: "How RSF Intelligence works: 30 connected steps, from finding who gives, to testing every idea, to an email a person sends.",
      title: "How it works",
      caption: "AI reads and proposes. Code checks, counts and decides. A person sends.",
    },
    breakdown: [
      {
        title: "Starting with the fundraising landscape",
        summary: "Compared the foundation with three similar nonprofits before building anything.",
        details:
          "I compared revenue, funding mix, partnership strategy and digital presence, and recommended diversifying contributions and sharpening the impact metrics. I also listed what the foundation's public information leaves unclear, such as program outcomes and finances.",
      },
      {
        title: "Every prospect on a map",
        summary: "Foundations, companies and events on a terrain map, as a network or as a list, with a file on each.",
        image: "/images/gallery/rsf-explore.webp",
        details:
          "Each funder's file holds the next step, the people, the eligibility rules and the sources behind them. All organisations in the screenshot are fictional.",
      },
      {
        title: "Who can introduce us",
        summary: "Traces links from the foundation's own sponsors, partners and board to each funder.",
        image: "/images/gallery/rsf-network.webp",
        details:
          "Every funder it reads gets an answer: already knows the foundation, a way in, or a cold start. Documented links are drawn differently from possible ones. All names in the screenshot are fictional.",
      },
      {
        title: "Ideas that have to survive",
        summary: "Three things to start with, each from a different place and each with what to do first.",
        image: "/images/gallery/rsf-ideas.webp",
        details:
          "It thinks up ideas freely, turns the best into small plans, and drops what the funder's own rules or the hours of work don't support. A different AI model then tries to prove each survivor wrong: 125 ideas were suggested and 59 held up. When staff rate ideas, similar ones move up or down, and the card says why.",
      },
      {
        title: "Money and help beyond grants",
        summary: "Start from a need, and compare the ways to meet it by cost, hours and how long the help lasts.",
        image: "/images/gallery/rsf-resources.webp",
        details:
          "It covers city money, paid program work, sponsors, business deals, employee giving and free help. An offer needs its own words on the page, still has to be open, and has to be meant for a group like this one.",
      },
      {
        title: "What local fundraisers really keep",
        summary: "Golf days, dinners and runs compared by what was left after costs.",
        image: "/images/gallery/rsf-events.webp",
        details:
          "The figures come from the tax returns of nonprofits nearby, so the foundation can judge an event before committing to it. It also priced 21 golf sponsor packages to compare with the foundation's own. The numbers in the screenshot are invented.",
      },
      {
        title: "AI reads, code checks",
        summary: "A fact from a web page only counts if its quote is on that page, word for word.",
        details:
          "Numbers, names and dates also have to appear inside the quote. A second reading looks for rules the first one missed on the likely winners. In a random sample of 32 kept facts from an earlier run, read by another AI model against their quotes, 28 were fully backed, three added a detail from elsewhere on the page and one was out of date.",
        outcome: { url: "https://github.com/FrankPonce/rsf-intelligence/blob/main/docs/workflow/workflow.md", label: "Every step and its check" },
      },
      {
        title: "People stay in charge",
        summary: "Research never changes a rating, the shortlist order or anything a person wrote.",
        details:
          "Outside drafts only use wording that a named person has cleared, and a failed eligibility rule keeps a funder off the shortlist. Staff notes, contact lists and anything marked confidential are never sent to the AI service, and students' names are never collected.",
      },
    ],
  },
  {
    slug: "prism",
    archived: true,
    title: "PRISM: Agent Skills for Evidence-Governed AI-Assisted Research",
    shortTitle: "PRISM: doing research with AI agents",
    category: "agents",
    status: "v0.1 · Open source",
    repo: { url: "https://github.com/FrankPonce/prism" },
    bannerFit: "contain",
    highlights: [
      { value: "10", label: "Agent Skills for Claude Code, Codex and other hosts" },
      { value: "140", label: "tests that corrupt research artifacts on purpose" },
      { value: "1", label: "rule: evidence outranks agent consensus" },
    ],
    description:
      "An open-source Agent Skills suite for doing research with AI agents without fooling yourself. The researcher sets the question, scope and budget; agents plan, run and check; every claim is traced to its evidence.",
    company: { name: "Agent Skills for Claude Code", logo: "/images/logos/claude.webp" },
    date: "Dec 2026",
    tags: ["LLM Agents", "Agent Skills", "Prompting", "Research Methods", "Reproducibility", "Claude Code", "Python"],
    heroImage: "/images/projects/prism-banner.svg",
    overview:
      "AI agents can now plan studies, read the literature, run analyses and write the report, which makes it very easy to produce research that looks rigorous and isn't. PRISM (Protocol for Rigorous Investigation and Scientific Methodology) is a portable Agent Skills suite that keeps a human in charge and keeps the agents honest.\n\nThe human research director decides the question, scope, spending and publication. Agents in separate roles (strategist, engineer, auditor, evaluator) plan, build, run and check. Every claim carries an evidence label, and evidence outranks agent agreement. It works across disciplines, including qualitative, historical and field research, not only machine learning, and installs into Claude Code, Codex or any host that follows the Agent Skills specification.",
    accomplishment:
      "v0.1 ships ten skills: a core orchestrator plus specialists for planning, literature, analysis, audit, reproduction, recursive research, mentoring, cloud-spend guarding and reporting, with six tutorials and worked examples.\n\nThe tooling is plain Python with 140 tests that deliberately tamper with research artifacts: edited frozen files, preregistration written after the run, fabricated or non-supporting citations, train/test leaks, tuning against a sealed test set, unapproved spending and prompt-injected instructions. Whether PRISM actually improves research outcomes is untested, and the README says so: a preregistered comparison against no skill, unstructured multi-agent work and ARIS is written but not yet run.",
    breakdown: [
      {
        title: "The research cycle",
        summary: "Plan, run, analyse, audit, reassess, decide, around a human research director.",
        image: "/images/projects/prism-research-cycle.svg",
        details:
          "Each milestone gets an independent audit, a reassessment and an update of the gap registry, then ends in an explicit decision: continue, redirect, terminate or escalate to the human. Iteration and cost budgets, stall and duplicate detection, and human approval for strategic changes are enforced by scripts, not left to good intentions.",
      },
      {
        title: "Every claim is evidence-labelled",
        summary: "From anecdote to independent replication, so nobody mistakes a demo for a result.",
        image: "/images/projects/prism-evidence-levels.svg",
        details:
          "A claim ledger ties each statement to its source and evidence level. Structural checks catch citations that don't support the claim, quotes missing from the source, drifted or misrounded numbers and 'independent' confirmations that aren't. The same model in a fresh context does not count as independent verification.",
      },
      {
        title: "Guardrails that run, not just rules on a page",
        summary: "Freeze locks, sealed test sets, spend caps and Claude Code hooks that block before damage is done.",
        details:
          "Hashing and freeze locks detect changes to frozen data and preregistrations; an append-only journal and blind assessments catch edits after the fact. On Claude Code, optional hooks block reads of sealed data and unapproved paid compute, and restore project context after compaction. Its limits are listed plainly: hashing detects change but can't stop an agent reading sealed data; only custody does.",
        outcome: { url: "https://github.com/FrankPonce/prism", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "cadetx-competitor-demand-prediction-using-job-postings",
    shortTitle: "Competitor demand prediction · SIGNALS",
    category: "data",
    status: "Sprint 12 of 12",
    repo: { url: "https://github.com/FrankPonce/competitor-demand-prediction" },
    live: { url: "https://signals-hiring.vercel.app", label: "SIGNALS console" },
    bannerFit: "contain",
    highlights: [
      { value: "8,000+", label: "job postings analysed" },
      { value: "212", label: "skills in a shared taxonomy" },
      { value: "~9×", label: "Anthropic's open roles in two years" },
    ],
    title: "Competitor Demand Prediction Using Job Postings",
    description:
      "Reading Google, OpenAI, NVIDIA and Anthropic's public job postings as early signals of where each company is heading, using NLP, trend analysis and demand forecasting.",
    company: { name: "CadetX", logo: "/images/logos/cadetx.webp" },
    inProgress: true,
    tags: ["NLP", "Python", "Forecasting", "Competitive Intelligence", "Data Ethics"],
    heroImage: "/images/projects/cadetx-banner.svg",
    cardImage: "/images/projects/cadetx-banner-art.svg",
    overview:
      "Job postings show what a company plans to do before it shows up in earnings reports or product launches. In this 12-sprint CadetX project I'm building an end-to-end hiring-intelligence pipeline for four frontier AI companies: collect postings every week, clean them with NLP, extract skills, track hiring velocity, forecast demand and compare the companies, ending in decision-ready insights for strategy, talent and product teams.\n\nI'm running it solo, rotating through the Scrum Lead, Data Quality, Documentation and Tech Lead roles each sprint, with every decision, dataset and weekly note kept in a public GitHub repository.",
    accomplishment:
      "Six of twelve sprints are done. I built compliant collectors for all four companies, an NLP pipeline over 8,000+ postings, a 212-skill taxonomy, and multi-year hiring histories rebuilt from Internet Archive captures. The signals are already clear: Anthropic's open roles grew about 9× in two years, and each company has a distinct hiring fingerprint, from Anthropic's safety and go-to-market roles to NVIDIA's GPU and HPC stack. Demand forecasting is next.",
    breakdown: [
      {
        title: "Finding legal data sources",
        summary: "Reviewed every company's terms and robots.txt and documented a compliant route for each, before collecting anything.",
        details:
          "Anthropic and OpenAI publish their postings through documented public job-board APIs (Greenhouse and Ashby), with CC BY history from Epoch AI since March 2026. NVIDIA's Workday board allows its sitemap-listed job pages, and Google's careers results pages allow first pages only, so Google is a deliberate sample. All evidence is in a source register.",
        outcome: { url: "https://github.com/FrankPonce/competitor-demand-prediction/blob/main/docs/sprints/sprint-01-data-sources-legal.md", label: "Sprint 1 review" },
      },
      {
        title: "Building the collectors",
        summary: "Four rate-limited collectors that respect robots.txt, scrub personal data and keep each posting's source URL.",
        details:
          "The first snapshot collected 675 Anthropic, 816 OpenAI, 100 NVIDIA and 579 Google postings, plus 4,111 historical Anthropic and OpenAI postings. Weekly snapshots track when each posting first appeared and when it closed, which later becomes hiring velocity. Each company has a data collection report covering sources, legal checks, fields and limitations.",
        outcome: { url: "https://github.com/FrankPonce/competitor-demand-prediction/tree/main/reports/data-collection", label: "Data collection reports" },
      },
      {
        title: "Cleaning the text for NLP",
        summary: "A unified 4,909-posting corpus, with 23–54 % of each description stripped as boilerplate.",
        details:
          "The pipeline splits each posting into responsibilities, requirements and pay, removes company blurbs and legal text, extracts salary ranges, and lemmatizes the text with spaCy, so skills can be compared fairly across companies in the next sprint.",
        outcome: { url: "https://github.com/FrankPonce/competitor-demand-prediction/blob/main/reports/preprocessing/summary.md", label: "Preprocessing summary" },
      },
      {
        title: "Extracting skills",
        summary: "A shared 212-skill taxonomy across 19 categories, turning free-text postings into comparable features.",
        details:
          "Skills, role family, seniority, years of experience and education requirements are extracted from each posting and checked by hand on a sample (89 % precision). The same taxonomy covers all four companies, so a skill means the same thing everywhere.",
        outcome: { url: "https://github.com/FrankPonce/competitor-demand-prediction/blob/main/reports/skills/summary.md", label: "Skills summary" },
      },
      {
        title: "Reading hiring trends",
        summary: "Multi-year open-role histories, rebuilt from Internet Archive captures and validated against daily data within 1.2 %.",
        details:
          "Weekly flows of new and closed postings show who is accelerating and in which teams. Anthropic grew from about 74 open roles at the end of 2024 to about 670 two years later, Google's open roles rose about 70 % since 2023 with a clear yearly cycle, and the role mix shows where each company is shifting its bets.",
        image: "/images/projects/cadetx-open-roles.webp",
      },
      {
        title: "Comparing the competitors",
        summary: "Each company's hiring fingerprint: the skills it over-indexes on compared with the other three.",
        details:
          "On like-for-like data, Anthropic leans on safety and go-to-market roles, OpenAI on APIs and platform, NVIDIA on its GPU, HPC and robotics stack, and Google on cloud sales, generative AI and a management layer. The comparison also covers seniority, location footprint and disclosed pay.",
        image: "/images/projects/cadetx-distinctive-skills.webp",
      },
    ],
  },
  {
    slug: "wayfair-ai-agent-engineering-for-business-intelligence-externship",
    shortTitle: "Wayfair AI agents → Market Scout",
    status: "Externship → open source",
    category: "agents",
    repo: { url: "https://github.com/FrankPonce/market-scout", label: "Market Scout repo" },
    highlights: [
      { value: "4", label: "n8n agents for Wayfair, plus a live dashboard" },
      { value: "13/13", label: "Market Scout claims cited" },
      { value: "7/13", label: "fully backed when a judge model checked" },
    ],
    title: "Wayfair AI Agents → Market Scout: Category Intelligence, From n8n Workflows to an Agentic System",
    description:
      "Four n8n AI agents I built for Wayfair to track area-rug trends and competitors across Amazon, Walmart and Wayfair, feeding a live category-intelligence dashboard. Afterwards I rebuilt them as Market Scout, an open-source agent that plans its own research and has every claim checked against its source.",
    company: { name: "Wayfair", logo: "/images/logos/wayfair.webp" },
    date: "Aug 2026",
    verified: true,
    tags: ["AI Agents", "LLM Evaluation", "Competitive Intelligence", "n8n", "LangGraph", "MCP", "Retail Analytics"],
    heroImage: "/images/projects/market-scout-banner.svg",
    overview:
      "A category team needs to know what shoppers will want next and where competitors leave gaps, and that research is slow by hand. In this Wayfair program, run through Extern, I built it as a set of n8n AI agents for the area-rug category: one finds emerging trends in product and social data, one benchmarks competitors' pricing and assortment, one turns both into on-brand content ideas, and one merges everything into a single live dashboard.\n\nAfter the externship I rebuilt the idea as Market Scout, in LangGraph instead of n8n. Give it a product category and a country, and the agent decides its own next step: which questions to answer, which data source to call, what to try when one fails and when it has enough evidence. Every claim in the brief must cite its source, a second model checks each claim against that source, and an MCP server lets other AI tools call it.",
    accomplishment:
      "I built and tested four working agents and their outputs: a market-trend report, a competitor analysis across Amazon, Walmart and Wayfair products, a content-strategy report, and the Area Rug Category Intelligence Dashboard shown here, with video walkthroughs of the workflows.\n\nMarket Scout then made the research checkable. In its first judged run all 13 claims were cited, but only 7 were fully backed; the other 6 were inferences the source didn't state. That gap between \"cited\" and \"backed\" is exactly what a citation check alone can't see, so its evals report both.",
    // Previously the Google Slides deck:
    // https://docs.google.com/presentation/d/1rBJiVlPQgJw5gAPcbkuwcFlJ_jhRbTt5-VyuWLCGfSE/edit?usp=sharing
    featuredOutcome: {
      url: "/embeds/area-rug-dashboard.html",
      label: "Area Rug Category Intelligence Dashboard",
      wide: true,
    },
    certificateUrl: "/certificates/wayfair-extern-certificate.pdf",
    breakdown: [
      {
        title: "Moodboard generator",
        summary:
          'A prompt step that turns a short style idea like "beige round rug" into a detailed image prompt for a visual moodboard.',
        details:
          "I designed and iterated the prompt templates and system message, compared the generated moodboards side by side, and kept only the changes that improved style and composition.",
        outcome: {
          url: "https://docs.google.com/document/d/1dATsvZH7sXvLisfRlk9o5QbC9Jga5km3D7d3xJKChEE/edit?usp=sharing",
        },
      },
      {
        title: "Trend discovery agent",
        summary:
          "Finds emerging rug trends by combining Amazon products with Instagram, Pinterest and design-blog signals.",
        details:
          "The agent filters and standardises the product data, uses LLMs to identify the trend segments worth acting on, generates a moodboard image for each, and assembles a market-trend report covering market size, colour palettes, risks and recommendations.",
        outcome: { url: "https://drive.google.com/file/d/1usMxweFUVYHpePtpBiUo4EaIKxoN4s_A/view?usp=sharing" },
        workflow: "/workflows/trend-discovery-agent.json",
      },
      {
        title: "Competitor monitoring agent",
        summary:
          "Benchmarks Wayfair against Amazon and Walmart on price, features and reviews, and shows where the gaps are.",
        details:
          "It merges the three retailers' product feeds into one dataset, then runs a chain of LLM steps for an executive summary, pricing and whitespace analysis, supplier identification and recommendations, assembled into one competitor report.",
        outcome: { url: "https://drive.google.com/file/d/1PYX7B5gxFvyVk6Dv6iP7seMjouJjkxsA/view?usp=sharing" },
        workflow: "/workflows/competitor-analysis-agent.json",
      },
      {
        title: "Content strategy agent",
        summary:
          "Turns the trend and competitor findings into shopper-focused content ideas, social captions and campaigns in Wayfair's voice.",
        details:
          "I rewrote the agent's prompt and system message so every recommendation starts from a real homeowner need and ends in a shoppable content idea, added an executive summary and a structured output, and tested the updated workflow end to end.",
        outcome: { url: "https://www.loom.com/share/34c244b52ba747b495122d77e765c7fb" },
        workflow: "/workflows/content-strategy-agent.json",
      },
      {
        title: "Dashboard builder agent",
        summary:
          "I built an agent that merges the trend and competitor reports into one live category-intelligence dashboard.",
        details:
          "The workflow takes the market-trend and competitor reports through an upload form, parses out segments, color palettes, risks, price bands, whitespace gaps and supplier data, and fills a dashboard template to produce the Area Rug Category Intelligence Dashboard shown above.",
        workflow: "/workflows/dashboard-builder-agent.json",
      },
      {
        title: "Market Scout: an agent that plans its own research",
        summary: "Turns \"oat milk, Finland\" into research questions, then picks which tool to call next.",
        image: "/images/projects/market-scout-flow.svg",
        details:
          "Structured price, brand and trend data comes first, then web search. A successful call becomes numbered evidence (E1, E2, …); a failure goes back to the agent so it can adapt instead of crashing.",
      },
      {
        title: "Nothing printed unchecked",
        summary: "A critique step and a judge model check every claim against its cited evidence.",
        image: "/images/projects/market-scout-banner.svg",
        details:
          "Unsupported claims send the draft back for one rewrite. The final brief has a summary, findings, risks, recommendations and open questions, printed as a page from a vintage trade catalogue.",
      },
      {
        title: "Evals that don't flatter",
        summary: "A scorecard of citation coverage, faithfulness, tool errors, revisions, tokens and time per run.",
        details:
          "Agent mode is compared with a fixed chain on the same cases: the chain wrote 33–40 uncited claims per brief, the agent cited every one. The README is explicit about the limits: the judge hasn't been checked against human labels yet, and three cases are a demonstration, not a benchmark.",
        outcome: { url: "https://github.com/FrankPonce/market-scout", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "data-analyst-portfolio",
    archived: true,
    shortTitle: "BI dashboards",
    category: "data",
    status: "Live dashboards",
    repo: { url: "https://github.com/FrankPonce/Data-Insight-Dashboards" },
    highlights: [
      { value: "2", label: "interactive dashboards, Tableau and Power BI" },
      { value: "2016–23", label: "airline reviews analysed" },
    ],
    title: "BI Dashboards in Tableau and Power BI",
    description:
      "Interactive Tableau and Power BI dashboards that turn raw datasets into clear, filterable stories, from airline customer reviews to bike-share rider behavior.",
    tags: ["Power BI", "Tableau", "SQL", "Data Visualization"],
    heroImage: "/images/projects/british-airways-tableau.webp",
    overview:
      "Two interactive dashboards, each built end to end: cleaning and shaping the data, choosing the KPIs that matter, and designing views that let someone without an analytics background find answers on their own. Both are live below, so you can filter and click through them here.",
    dashboards: [
      {
        title: "British Airways Reviews (Tableau)",
        description:
          "Customer review ratings from 2016 to 2023, broken down by month, country, aircraft, seat type and traveller type, with KPI tiles for cabin staff, food, entertainment, ground service and seat comfort.",
        outcome: {
          url: "https://public.tableau.com/views/Project1_17261701024660/Dashboard1",
        },
      },
      {
        title: "Cyclistic Bike-Share (Power BI)",
        description: "How casual riders and annual members use Cyclistic bikes differently.",
        outcome: {
          url: "https://app.powerbi.com/view?r=eyJrIjoiZjVjNTY3YTEtNTI3NS00OWEzLTkzMDQtODBiOWYzOGQ5NTdkIiwidCI6ImFjNzllNWE4LWUwZTQtNDM0Yi1hMjkyLTJjODliNWMyODM2NiIsImMiOjF9",
        },
      },
    ],
  },
  {
    slug: "optimizing-post-disaster-road-restoration-with-reinforcement-learning-a-traveler-behavior-aware-approach",
    shortTitle: "Reinforcement learning for post-disaster road restoration",
    category: "research",
    status: "Published",
    live: { url: "https://www.sciencedirect.com/science/article/abs/pii/S0951832026001870", label: "Read the paper" },
    highlights: [
      { value: "+68.4 %", label: "traffic acceleration vs. benchmark heuristics" },
      { value: "RESS", label: "Elsevier journal" },
    ],
    title:
      "Optimizing Post-Disaster Road Restoration with Reinforcement Learning: A Traveler-Behavior-Aware Approach",
    description:
      "Reinforcement learning that decides which roads to repair first after a disaster. Published in Reliability Engineering & System Safety (Elsevier).",
    company: { name: "Honors College @ Florida International University", logo: "/images/logos/fiu-honors.webp" },
    date: "Dec 2025",
    tags: ["Reinforcement Learning", "Machine Learning", "Simulation", "Research", "Written Communication"],
    overview:
      "When a tornado or flood blocks roads, crews can only repair a few at a time, nobody knows exactly how long each repair will take, and every road that reopens changes how people drive. The usual goal, finishing the repairs as fast as possible, ignores that last part.\n\nThis paper builds TARM (Traveler-Adaptive Restoration Mechanism): a reinforcement learning agent that decides which damaged roads to restore next, trained inside a day-to-day traffic simulation where travelers adapt their routes gradually. We tested it on the Sioux Falls road network under tornado scenarios based on historical data.",
    accomplishment:
      "Published in Reliability Engineering & System Safety (Elsevier), co-authored with Maryam Babaee, Namrata Saha, Shabnam Rezapour and M. Hadi Amini at FIU.\n\nAgainst two standard ways of ranking repairs, a road-centrality ranking and a traffic-flow heuristic, TARM got traffic moving up to 68.4 % faster after the disaster. The finding that surprised us: more crews and a shorter repair period don't automatically mean better traffic during the response phase, and can even make it worse.",
    featuredOutcome: {
      url: "https://www.sciencedirect.com/science/article/abs/pii/S0951832026001870",
      label: "Reliability Engineering & System Safety",
      image: "/images/projects/ress-journal-cover.webp",
    },
    breakdown: [
      {
        title: "Why it's hard",
        summary: "Few crews, uncertain repair times and travelers who adapt day by day.",
        image: "/images/projects/rl-challenges.svg",
        details:
          "Three things make restoration planning messy: crews are scarce, damage data is incomplete so repair times are uncertain, and every reopened road shifts traffic as people slowly change routes. That calls for a method that is stochastic, sequential (decisions are staged as crews free up) and model-free, which rules out a single classic optimisation model.",
      },
      {
        title: "The method",
        summary: "An RL agent on a Markov decision process, with traffic simulated in its environment.",
        image: "/images/projects/tarm-flow.svg",
        details:
          "At each stage the agent picks a subset of the still-damaged roads for the available crews; the next stage begins once they're restored. Its learning environment runs an optimization-based day-to-day traffic simulation and returns how much the decision sped up post-disaster traffic, which is the reward the agent learns to maximise.",
      },
      {
        title: "The test",
        summary: "Sioux Falls road network, tornado scenarios from historical data, two benchmarks.",
        image: "/images/projects/road-restoration.webp",
        details:
          "We compared TARM with a flow-unaware ranking by betweenness centrality and a flow-aware heuristic that prioritises roads by traffic flow, across different disruptions and crew levels, and varied how quickly news of each repair reaches travelers.",
      },
      {
        title: "What we found",
        summary: "Up to 68.4 % more traffic acceleration, and faster repairs aren't always better.",
        image: "/images/projects/rl-findings.svg",
        details:
          "TARM beat both benchmarks in every test instance, by up to 68.4 %. Travelers' route choices and how fast repair information spreads both change the optimal policy. Adding crews to finish sooner didn't necessarily help traffic during the response period, so the length of the restoration period, a common efficiency measure in earlier studies, turns out to be a poor one.",
      },
    ],
    heroImage: "/images/projects/road-restoration.webp",
  },
  {
    slug: "green-refactoring-for-microservices",
    title: "Green Refactoring for Microservices: LLM Agents for Energy-Aware Architecture",
    shortTitle: "Green refactoring for microservices",
    category: "research",
    status: "Ongoing · with University of L'Aquila",
    description:
      "An EDISS research project with the University of L'Aquila: a multi-agent LLM pipeline that detects energy-wasting architectural smells in microservices from runtime data, applies green refactoring tactics, and measures the energy saved.",
    company: { name: "Åbo Akademi × University of L'Aquila", logo: "/images/logos/ediss.webp" },
    date: "Oct 2026 – Apr 2027",
    inProgress: true,
    tags: ["LLM Agents", "Multi-Agent Systems", "Software Architecture", "Green Software", "Microservices", "Research"],
    heroImage: "/images/projects/green-refactoring-banner.svg",
    highlights: [
      { value: "150 → 24", label: "studies screened → kept in our review" },
      { value: "3", label: "research questions: detect, refactor, measure" },
      { value: "J/req", label: "measured energy per request, not estimates" },
    ],
    overview:
      "Microservices are the standard for large distributed systems, but many small, independently running services add energy overhead, and refactoring is almost always driven by maintainability or performance, not energy. Only about 2 of 40 studies in a recent review use refactoring to save energy, and finding which architectural choices waste energy takes deep manual analysis.\n\nWith Toyibu Olaniyi Abidogun and Abderahim Mojahid, supervised by Dr. Roberta Capuano, Eoan O'Dea and Prof. Henry Muccini at the University of L'Aquila, I'm designing a multi-agent LLM pipeline that takes a catalogue of architectural bad smells and green refactoring tactics, detects the smells in a running microservice system, applies the matching tactic, and measures the result.",
    accomplishment:
      "We've finished the state-of-the-art review and presented the plan on 30 October 2026: 150 studies screened across three search strings, 24 kept. No existing work combines microservices, measured energy, smell detection, refactoring, LLM agents and runtime data, which is the gap this project fills.\n\nThe evaluation is set up to measure, not estimate: a whole-machine smart plug as ground truth, per-pod energy from Kepler on a k3s cluster running Google's Online Boutique, and workload-normalised energy (joules per request served) as the main metric. Results are planned for spring 2027, aimed at a journal publication.",
    breakdown: [
      {
        title: "RQ1 · Detection",
        summary: "How well do LLM agents detect architectural bad smells from runtime monitoring data?",
        image: "/images/projects/green-pipeline.svg",
        details:
          "We first detect the smells by hand on Online Boutique, using metrics and a call graph built from traces, to create ground truth. The detection agent then works from a condensed summary of the same runtime data, scored on precision, recall and MCC.",
      },
      {
        title: "RQ2 · Refactoring",
        summary: "Can LLM agents apply green refactoring tactics without breaking the system?",
        image: "/images/projects/green-refactoring-banner.svg",
        details:
          "The refactoring agent applies each tactic's prescribed response. A change only counts if the system still builds, regression tests pass, API contracts are kept and the smell is gone, with a human approving every change. Open-weight models (Qwen, Gemma, Devstral) run locally with Ollama on a 20 GB GPU.",
      },
      {
        title: "RQ3 · Energy impact",
        summary: "Does agent-refactored code actually use less energy under the same workload?",
        image: "/images/projects/green-measure.svg",
        details:
          "The refactored system runs the same workloads as the pre-refactoring baseline, repeated, and we compare energy per request, CPU, latency and throughput, and how closely the agents' choices match expert manual refactoring.",
      },
    ],
  },
  {
    slug: "rei",
    title: "REI: Recursive Evolving Intelligence",
    shortTitle: "REI: a program learner that keeps what it learns",
    category: "research",
    status: "Ongoing · Independent research",
    repo: { url: "https://github.com/FrankPonce/recursive-evolving-intelligence" },
    bannerFit: "contain",
    highlights: [
      { value: "295 / 10", label: "right / wrong answers on 724 development tasks" },
      { value: "34 vs 3", label: "of 160 harder sealed tasks: library grown level by level vs learned once" },
      { value: "0", label: "mismatches in 9M checks of the Rust core against Python" },
    ],
    description:
      "An independent research project on a system that writes small programs from input-output examples and keeps the useful parts for later. It runs on one CPU core with no language model, and every answer is checked exactly against the examples.",
    date: "2026 – present",
    inProgress: true,
    tags: ["Program Synthesis", "Continual Learning", "Neuro-Symbolic AI", "Research Methods", "Python", "Rust", "Reproducibility"],
    heroImage: "/images/projects/rei-banner.svg",
    overview:
      "REI is given a few input-output examples and searches for a small program that produces every output. What makes it a learner is a library that grows from its own solutions: recurring parts become named entries that later searches can call as if they were built in. The research question is when that knowledge compounds, making later problems cheaper or solvable at all, and when it gets in the way.\n\nSmall models trained offline help the search by ranking and reordering candidates. None of them can accept an answer; only the exact check does that. REI continues REI II, my earlier neuro-symbolic architecture built and measured on a phone.",
    accomplishment:
      "As of 23 December 2026, REI gets 295 of 724 development tasks right and 10 wrong, with 10 reference seconds of work per task on one CPU core. These are development results: the system was tuned on those tasks. The latest gain, from 259, came from a textbook of ready-made functions it can now use, not from learning on its own.\n\nOn four sealed task families, written blind and scored once, a library grown level by level solved 34 of 160 harder tasks, against 3 for a library learned once. That was one run of an older configuration and hasn't been repeated, and one family accounts for 17 of the 31 extra tasks. Budgets are counted in exact work units that the Python reference and the Rust core charge identically, so results don't depend on how fast the machine is.",
    figure: {
      src: "/images/projects/rei-brain.svg",
      alt: "How REI thinks: examples are typed and routed, search stages run in order, learned helpers only propose or rerank, and every candidate must pass an exact check before it becomes the answer. Solved programs are consolidated into a library that feeds later searches.",
      title: "How REI thinks",
      caption: "Drawn from the code. The learning route runs from a checked program into the library and back into the search.",
    },
    breakdown: [
      {
        title: "One task, start to finish",
        summary: "Keep the even numbers and triple them, worked out from four examples.",
        image: "/images/projects/rei-worked-example.svg",
        details:
          "This is a real run on a made-up task. The first search stage found the program, and the check confirmed it on all four examples and on an input REI hadn't seen.",
      },
      {
        title: "How a solution becomes a building block",
        summary: "A program solved once gets a name, and a later search uses it to solve something harder.",
        image: "/images/projects/rei-learning-loop.svg",
        details:
          "Also a real run. After learning to triple every number, REI solved \"keep the tripled values above 6\" by calling that entry. A fresh copy without the library found no answer with the same amount of work.",
      },
      {
        title: "What doesn't work yet",
        summary: "Negative results get the same weight as the good ones.",
        details:
          "Most solves come from hand-written search stages, not from learning. An earlier version was clearly behind another system, CrossBeam, on its benchmark of string tasks: 61 against 93 of 127. On general coding problems REI still gives more wrong answers than right ones, 11 right and 46 wrong of 275.",
        outcome: { url: "https://github.com/FrankPonce/recursive-evolving-intelligence/blob/main/docs/build-log.md", label: "Build log" },
      },
      {
        title: "Where it's going",
        summary: "Repeat the strongest result before claiming more.",
        details:
          "The next important step is repeating the library result on fresh sealed tasks with today's system. Experiments are written down before they run and recorded whatever they show.",
        outcome: { url: "https://github.com/FrankPonce/recursive-evolving-intelligence", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "rei-ii",
    archived: true,
    title: "REI II: Recursive Evolving Intelligence",
    shortTitle: "REI II: neuro-symbolic intelligence on a phone",
    category: "research",
    status: "Continued as REI",
    repo: { url: "https://github.com/FrankPonce/rei-ii" },
    bannerFit: "contain",
    highlights: [
      { value: "74 / 83", label: "held-out CLINC150 targets, vs 46 for a 1.7B LLM" },
      { value: "2 vs 513", label: "wrong routes, typed parser vs LLM" },
      { value: "40.5 µs", label: "parse time on a Galaxy S21 Ultra" },
    ],
    description:
      "An independent research project on a resource-efficient neuro-symbolic architecture: knowledge graphs, belief revision and a small neural encoder that only proposes, running offline on a phone. Frozen experiments, evidence-labelled results and published negatives.",
    date: "2026",
    tags: ["Neuro-Symbolic AI", "Knowledge Graphs", "Continual Learning", "Research Methods", "Kotlin", "Python", "On-Device AI"],
    heroImage: "/images/projects/rei-ii-banner.svg",
    overview:
      "REI II asks whether a small neuro-symbolic system can acquire, retain and transfer new problem-solving capabilities through experience, without large language models or retraining that a phone can't run. Symbolic components decide every action: a typed parser, a knowledge graph with truth maintenance, belief revision, bounded planning and independent verification. A 23 MB INT8 encoder only proposes candidates, which the symbolic side checks.\n\nIts practical testbed is Automata, an offline-first Android assistant, where the mechanisms meet real requests, real latency budgets and no network.",
    accomplishment:
      "On held-out halves of public datasets, the typed parser routed 74 of 83 CLINC150 targets with 2 wrong activations, against 46 of 83 and 513 wrong routes for a 1.7B-parameter language model, and reached 84/204 strict task success on MASSIVE against 35/204. On the phone it parses in 40.5 µs.\n\nThe method matters as much as the numbers: experiments are frozen before they run, every figure carries an evidence class (development, runtime, external), a second AI audits commits, and a human custodian holds a sealed benchmark the implementer never sees. Negative results get equal weight, such as finding that the encoder scores \"including\" against \"excluding\" at 0.983 similarity and can't verify meaning on its own.",
    breakdown: [
      {
        title: "How the research is run",
        summary: "Reproduce before extending, freeze then run once, split before looking, count outcomes not intents.",
        image: "/images/projects/rei-ii-scientific-method.svg",
        details:
          "Development seeds fix the harness; fresh reporting seeds run once after a recorded freeze commit. Datasets are split by position, id parity or pinned hash before anything is looked at. Correct actions, safe failures (asking or abstaining) and wrong actions are counted separately, because a right operation with a lost condition is still a wrong action.",
      },
      {
        title: "Routing against a small LLM",
        summary: "74/83 held-out targets with 2 wrong routes, vs 46/83 and 513 for LFM3-1.7B.",
        image: "/images/projects/rei-ii-routing-results.svg",
        details:
          "On a pre-declared sample with native tool calling, the LLM reached 59/83 with 48 wrong routes against the parser's 74/83 with none (p = 0.008). These are external results on public data held out by a split fixed in advance, though not independently authored.",
      },
      {
        title: "A published negative: BABEL-0",
        summary: "Similarity finds the right concept but can't verify meaning, so retrieval and verification must be separate.",
        image: "/images/projects/rei-ii-babel0-results.svg",
        details:
          "Four grounding approaches were compared on 58 requests written before any of them ran, including minimal pairs and must-not-act controls. Existing pipelines silently dropped unseen exclusions (6/6 wrong actions). That negative result became the next hypothesis: BABEL-1 trains a separate verifier and error-type classifier on the frozen encoder.",
        outcome: { url: "https://github.com/FrankPonce/rei-ii", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "filelynx",
    title: "FileLynx: Private File Conversion That Runs in Your Browser",
    shortTitle: "FileLynx",
    category: "ventures",
    status: "Live",
    description:
      "A free file toolkit for images, video, audio, PDFs, Word documents, spreadsheets, archives and fonts. Every file is converted on your own device, so nothing is uploaded and there's no account.",
    company: { name: "Gravital Technologies", logo: "/images/logos/filelynx.svg" },
    date: "Dec 2026",
    tags: ["Product Design", "TypeScript", "WebAssembly", "Privacy by Design", "React", "Astro", "Playwright", "Cloudflare"],
    heroImage: "/images/projects/filelynx-banner.svg",
    repo: { url: "https://github.com/FrankPonce/filelynx" },
    live: { url: "https://filelynx.app", label: "Open FileLynx" },
    highlights: [
      { value: "167", label: "published conversions, each with a fixture and tests" },
      { value: "0", label: "bytes uploaded: everything runs in your tab" },
      { value: "2", label: "decoders per check: outputs verified by a different one" },
    ],
    overview:
      "Most online converters work by uploading your file to someone else's server: contracts, scans of IDs, family photos, payroll sheets. Once it's uploaded, you can't see what happens to it.\n\nFileLynx does the work where the file already is. The conversion engines are WebAssembly and JavaScript running in Web Workers inside your browser tab, so the file never leaves the device. It covers PDFs (merge, split, sign, compress), Word to PDF, a document scanner, images, a GIF studio, video and audio, spreadsheets and data, archives, fonts and QR codes, all free and without an account.",
    accomplishment:
      "FileLynx is live at filelynx.app, with the workspace at work.filelynx.app. A conversion is only offered once an adapter implements it, its licence is reviewed, a fixture exercises it and an automated test checks the output with a different decoder than the one that made it. 167 operations meet that bar today, and what each one loses is stated on its page.\n\nThe workspace runs under a strict Content Security Policy and loads no third-party scripts, fonts or analytics. AI agents can use the tools too, through WebMCP, an Agent Skill and llms.txt.",
    featuredOutcome: { url: "https://filelynx.app", label: "filelynx.app", image: "/images/gallery/filelynx-site-home.webp" },
    breakdown: [
      {
        title: "A workspace for any file",
        summary: "Drop, paste or pick a file: FileLynx detects its real format and shows what it can become.",
        image: "/images/gallery/filelynx-workspace-home.webp",
        details:
          "Real-format detection, a batch queue with ZIP download, \"use as input\" to chain steps, and a Ctrl K command palette that understands requests like \"png to webp\" or \"mp4 to gif\".",
      },
      {
        title: "A document scanner in the browser",
        summary: "Photograph pages or use the camera, and get a straightened, scanned-looking PDF.",
        image: "/images/gallery/filelynx-workspace-scan.webp",
        details:
          "FileLynx finds the four corners of the page, straightens it and cleans it up with auto levels, greyscale or black and white. Several pages become one PDF, all without uploading anything.",
      },
      {
        title: "GIF Studio",
        summary: "Images or video to GIF, with an editor and a live player.",
        image: "/images/gallery/filelynx-workspace-gif.webp",
        details:
          "Edit timing, crop, rotate, flip, add effects and captions or change single frames, then export GIF, MP4 or WebM. Reverse, boomerang, speed changes and sprite sheets are built in.",
      },
      {
        title: "Tested like a product, not a demo",
        summary: "Playwright runs every published single-file conversion through the real UI against a production build.",
        details:
          "Each download is checked by an independent decoder, and every result is validated (real signature, parsed header, UTF-8, JSON or XML parse) before it can be downloaded. The public site and the workspace are separate origins on Cloudflare's edge, and neither has a backend that receives files.",
        outcome: { url: "https://github.com/FrankPonce/filelynx", label: "GitHub repository" },
      },
    ],
  },
  {
    slug: "stray-club",
    breakdown: [
      {
        title: "The shop",
        summary: "Filter by fit and garment type, and quick-add from a size picker on each card.",
        image: "/images/gallery/stray-shop.webp",
        details:
          "The bag drawer survives page changes thanks to in-place navigation, so the record player keeps playing while you browse.",
      },
      {
        title: "Product pages",
        summary: "A gallery with thumbnails, swipe on phones, click-to-zoom and collapsible details.",
        image: "/images/gallery/stray-product.webp",
        details:
          "The product art shown is placeholder drawings generated in code until the real prints are finished.",
      },
      {
        title: "A size guide people actually use",
        summary: "Hand-drawn measuring diagrams and a cm / inches switch in a drawer.",
        image: "/images/gallery/stray-size-guide.webp",
        details:
          "It opens as a drawer from every product page, so checking the fit never means leaving the product.",
      },
      {
        title: "Checkout that places the order itself",
        summary: "Prices checked on the server, a live delivery quote, Stripe Checkout, then a signed webhook places the print order.",
        image: "/images/gallery/stray-bag.webp",
        details:
          "The visitor's country is guessed at the edge without storing their IP, local-currency estimates come from the European Central Bank's daily rates, and Stripe charges the exact local amount.",
      },
    ],
    title: "Stray Club: A Print-on-Demand Clothing Store Built From Scratch",
    shortTitle: "Stray Club",
    category: "ventures",
    status: "Live · payments in test mode",
    description:
      "An alt, emo and y2k clothing label from Turku with its own store, built without Shopify or a framework: Stripe Checkout and webhooks, print-on-demand fulfilment in 45 countries, and a site that still loads in about a second.",
    company: { name: "Stray Club", logo: "/images/logos/stray-club.webp" },
    date: "Nov 2026",
    tags: ["Entrepreneurship", "E-commerce", "Automation", "Privacy by Design", "Stripe", "Cloudflare", "JavaScript"],
    heroImage: "/images/projects/stray-club-banner.svg",
    repo: { url: "https://github.com/FrankPonce/stray-club-shop" },
    live: { url: "https://stray-club.shop", label: "Visit the store" },
    highlights: [
      { value: "45", label: "delivery countries, local-currency prices" },
      { value: "0", label: "inventory or monthly platform fees" },
      { value: "~1 s", label: "page load, with a hand-built 3D renderer" },
    ],
    overview:
      "Small labels either rent a template store that looks like every other shop, or can't sell at all without stock, a warehouse and a payment setup. Stray Club is my answer for my own label: a store with a loud, distinct identity that sells made-to-order clothing worldwide with zero inventory and full control of the code.\n\nEverything you see, from the torn-paper cards and ransom-note type to the stop-motion 3D tee, is code rather than stock assets, built on static pages and five small serverless functions on Cloudflare.",
    accomplishment:
      "The store is live with payments in Stripe test mode until launch. Prices are checked on the server, a live delivery quote comes from the print partner, Stripe Checkout takes the payment, and a signed webhook places the print order. It guesses the visitor's country at the edge without storing their IP, shows local-currency estimates from the European Central Bank's daily rates, and has a double opt-in newsletter that issues each subscriber a one-use discount code.",
    featuredOutcome: { url: "https://stray-club.shop", label: "stray-club.shop", wide: true, embed: true },
  },
  {
    slug: "taloksi",
    breakdown: [
      {
        title: "The cast",
        summary: "Seventeen characters, each with their own voice and topics, host the lessons and react to your answers.",
        image: "/images/gallery/taloksi-cast.svg",
        details:
          "Every portrait is drawn in code rather than from image files, with six expressions, a signature prop and a name tag each. The pictures in the README are rendered from the same components the app uses.",
      },
    ],
    title: "Taloksi: A Finnish Course for People Settling in Finland",
    shortTitle: "Taloksi",
    category: "ventures",
    status: "v0.2 · playable on web",
    description:
      "A free app teaching Finnish the way it's actually spoken, side by side with the textbook version, plus practice for the citizenship test and notes on life in Finland. One React Native codebase for web, iOS and Android.",
    date: "Nov 2026",
    inProgress: true,
    tags: ["Product Design", "TypeScript", "React Native", "Entrepreneurship", "Expo", "EdTech"],
    heroImage: "/images/projects/taloksi-banner.svg",
    repo: { url: "https://github.com/FrankPonce/taloksi" },
    highlights: [
      { value: "26", label: "lessons across 4 units" },
      { value: "18", label: "Finnish-specific exercise types" },
      { value: "FSRS", label: "spaced-repetition review" },
    ],
    overview:
      "Generic language apps teach Finnish the way they teach Spanish, but Finnish is hard in different ways: fifteen cases, word endings that change meaning, and a spoken language that sounds nothing like the textbook. Taloksi (from asettua taloksi, to settle in) is built for those problems and for people building a life here, with the citizenship test that applies from March 2027 on the roadmap.",
    accomplishment:
      "Version 0.2 is playable on the web: a starter unit and four units with 26 lessons and 18 exercise types, spoken Finnish with audio on every sentence, sentence breakdowns into stems and endings, case and verb drills, and flashcards scheduled with FSRS, the algorithm behind modern Anki. Seventeen characters, each drawn in code with six expressions, host the lessons. I might release it as an app.",
  },
  {
    slug: "gradient-course",
    archived: true,
    breakdown: [
      {
        title: "Ten training programs",
        summary: "Each track is a program of weeks and sessions: learn, drill, problem, PR attempt and a closing test.",
        image: "/images/gallery/gradient-track.webp",
        details:
          "All ten tracks are built from the same lessons, questions, generators and cases: 370 sessions in total, from Big-O to agentic AI.",
      },
      {
        title: "Lessons with live diagrams",
        summary: "141 lessons, each teaching exactly one skill, many with an interactive diagram.",
        image: "/images/gallery/gradient-lesson.webp",
        details:
          "37 hands-on diagrams cover things like gradient descent, ROC thresholds, self-attention, A/B test power and SQL joins, plus 18 step-through algorithm visualizers.",
      },
      {
        title: "Mock tests",
        summary: "34 timed one-hour tests, scored on a difficulty-weighted 200–800 scale.",
        image: "/images/gallery/gradient-tests.webp",
        details:
          "No feedback until you submit, then a full review with explanations. Every answer also updates the per-skill ability estimate that decides what you practise next.",
      },
      {
        title: "Coding in the browser",
        summary: "65 problems in Python, JavaScript or real SQLite, with hints and solutions.",
        image: "/images/gallery/gradient-code.webp",
        details:
          "Python runs through Pyodide and JavaScript in a Web Worker, so there's no backend at all. Submissions feed the same skill mastery as the quizzes.",
      },
    ],
    title: "GRADIENT: An Adaptive AI, Data and Engineering Course",
    shortTitle: "GRADIENT",
    category: "ventures",
    status: "Live",
    description:
      "A self-contained, gamified course for interview prep and upskilling across coding, ML, generative and agentic AI, statistics, analytics and investing. Every answer updates a per-skill ability estimate that decides what you practise next.",
    date: "Nov 2026",
    tags: ["Adaptive Learning", "EdTech", "JavaScript", "Gamification", "Pyodide"],
    heroImage: "/images/projects/gradient-banner.webp",
    repo: { url: "https://github.com/FrankPonce/gradient-course" },
    live: { url: "https://frankponce.me/gradient-course/", label: "Play it live" },
    highlights: [
      { value: "141", label: "lessons across 10 tracks" },
      { value: "~850", label: "questions + 132 generators" },
      { value: "65", label: "coding problems run in the browser" },
    ],
    overview:
      "Interview prep for data and AI roles is spread across a dozen sites, and none of them know what you're actually weak at. GRADIENT teaches each skill, tests it with interview-style questions, measures mastery per skill and keeps pointing you at the gap, with XP, streaks, quests and a fake stock exchange to keep you coming back.",
    accomplishment:
      "It runs entirely in the browser with no build step, backend or dependencies: 141 lessons, about 850 hand-written questions plus 132 generators that produce new numbers on every draw, 73 multi-part cases, 34 timed mock tests scored on a 200–800 scale, 37 interactive diagrams, and 65 coding problems in Python, JavaScript or real SQLite.",
    featuredOutcome: { url: "https://frankponce.me/gradient-course/", label: "GRADIENT", wide: true, embed: true },
  },
];
