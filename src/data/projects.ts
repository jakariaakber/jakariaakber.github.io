/**
 * PROJECTS — the single source of truth for every project on the site.
 *
 * To add a new project: copy one entry below, give it a unique `slug`,
 * fill in the fields, and save. The home page, roadmap, and the case-study
 * page at /projects/<slug> all update automatically.
 *
 * To change a status: change `status` to "Planned" | "In Progress" | "Completed".
 * Only mark a project "Completed" once it is built, tested, and working.
 * Leave `demoUrl` / `githubUrl` empty ("") until a real link exists —
 * empty links are simply not shown, never faked.
 *
 * No fake screenshots, demos, results, clients, or testimonials are used
 * anywhere on this site.
 */

export type ProjectStatus = "Planned" | "In Progress" | "Completed";

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  demoUrl: string;
  githubUrl: string;
  /** Short note shown on the case-study page. */
  outcomeNote: string;
}

export const projects: Project[] = [
  {
    slug: "ai-customer-support-automation",
    title: "AI-Powered Customer Support Automation",
    category: "AI Workflow Automation",
    description:
      "Automatically classify incoming customer messages, draft AI-assisted responses, and route complex issues to a human — with full conversation logging.",
    problem:
      "Support teams answer the same kinds of messages repeatedly, response times suffer, and complex issues get lost in the queue.",
    solution:
      "A workflow that classifies each message, drafts a suggested response, and escalates anything complex or sensitive to a human — with every conversation stored for review.",
    features: [
      "Automatically classify customer messages",
      "Generate AI-assisted responses",
      "Route complex issues to a human",
      "Store conversations in Google Sheets or a database",
      "Error handling and logging",
    ],
    technologies: ["Python", "n8n", "LLM APIs", "Webhooks"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "smart-lead-generation-crm-automation",
    title: "Smart Lead Generation & CRM Automation",
    category: "Business Process Automation",
    description:
      "Capture leads from website forms, validate them, organise them automatically, and send follow-ups — without manual data entry.",
    problem:
      "Leads arrive in inboxes and spreadsheets, get entered by hand, and follow-ups are missed or delayed.",
    solution:
      "An automated pipeline from form submission to organised CRM records, with validation and automatic follow-up emails.",
    features: [
      "Capture leads from website forms",
      "Validate lead information",
      "Automatically organise leads",
      "Send follow-up emails",
      "Store leads in a CRM or Google Sheets",
    ],
    technologies: ["Python", "n8n", "APIs", "Google Sheets"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "ai-email-assistant",
    title: "AI Email Assistant",
    category: "AI Workflow Automation",
    description:
      "Categorise incoming email, summarise what matters, draft suggested replies, and flag priorities — with human approval before anything is sent.",
    problem:
      "Important emails get buried, replies take too long to draft, and priorities are hard to see at a glance.",
    solution:
      "An assistant that triages the inbox, summarises important messages, and drafts replies for review — never sending without human approval.",
    features: [
      "Categorise incoming emails",
      "Summarise important messages",
      "Draft suggested replies",
      "Identify priority emails",
      "Require human approval before sending emails",
    ],
    technologies: ["Python", "Gmail API", "LLM APIs"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "automated-invoice-document-processing",
    title: "Automated Invoice & Document Processing",
    category: "Data Processing Automation",
    description:
      "Extract information from invoices, validate it, organise the records, and generate structured reports — with errors flagged, not hidden.",
    problem:
      "Invoices are processed by hand: slow, error-prone, and hard to search or report on later.",
    solution:
      "An OCR-based pipeline that extracts invoice data, validates it against rules, stores organised records, and reports extraction errors for review.",
    features: [
      "Extract information from invoices",
      "Validate extracted information",
      "Organise document records",
      "Generate structured reports",
      "Handle extraction errors",
    ],
    technologies: ["Python", "OCR", "APIs"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "ai-research-assistant",
    title: "AI-Powered Research Assistant",
    category: "AI Workflow Automation",
    description:
      "Collect information from approved sources, summarise it, organise the findings, and generate structured reports with source links for verification.",
    problem:
      "Research means opening dozens of tabs, copying notes by hand, and losing track of where a fact came from.",
    solution:
      "A research workflow that gathers from approved sources only, summarises findings, and produces a structured report with verifiable source links.",
    features: [
      "Collect information from approved sources",
      "Summarise research",
      "Organise findings",
      "Generate structured reports",
      "Include source links for verification",
    ],
    technologies: ["Python", "APIs", "LLMs"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "ecommerce-business-automation",
    title: "E-commerce Business Automation",
    category: "Business Process Automation",
    description:
      "Automated order notifications, customer communication, inventory alerts, and basic sales reporting for small online stores.",
    problem:
      "Small stores handle orders, messages, stock checks, and reports manually — and things slip through the cracks as orders grow.",
    solution:
      "A set of connected workflows that notify on orders, keep customers informed, alert on low stock, and report sales regularly — with error notifications when a workflow fails.",
    features: [
      "Automated order notifications",
      "Customer communication",
      "Inventory alerts",
      "Basic sales reporting",
      "Workflow error notifications",
    ],
    technologies: ["Python", "n8n", "APIs"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "social-media-content-workflow",
    title: "Social Media Content Workflow",
    category: "AI Workflow Automation",
    description:
      "Generate content drafts, run them through an approval workflow, schedule approved posts, and track publishing status.",
    problem:
      "Content is drafted, approved, and scheduled across scattered chats and docs — posts get delayed or published without review.",
    solution:
      "A workflow that drafts content, routes it for approval, schedules only approved posts, and tracks what was published and when.",
    features: [
      "Generate content drafts",
      "Create content approval workflows",
      "Schedule approved content using supported integrations",
      "Track publishing status",
    ],
    technologies: ["Python", "n8n", "LLM APIs"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
  {
    slug: "business-analytics-dashboard",
    title: "Business Analytics Dashboard",
    category: "Data Processing Automation",
    description:
      "Collect business data, clean and process it, and present useful metrics and periodic reports through a professional dashboard.",
    problem:
      "Business data lives in several places, and owners make decisions without a clear view of the numbers that matter.",
    solution:
      "A pipeline that collects and cleans data, computes useful metrics, and presents them in a dashboard with periodic reports.",
    features: [
      "Collect business data",
      "Clean and process data",
      "Display useful metrics",
      "Generate periodic reports",
      "Present information through a professional dashboard",
    ],
    technologies: ["Python", "SQL", "Dashboard Tools"],
    status: "Planned",
    featured: false,
    demoUrl: "",
    githubUrl: "",
    outcomeNote:
      "Personal / demonstration project — in planning. No client results yet.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Projects marked Completed and flagged featured — shown in "Featured Projects". */
export const featuredProjects: Project[] = projects.filter(
  (p) => p.featured && p.status === "Completed",
);
