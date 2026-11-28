/**
 * SITE CONFIG — edit this one file to update personal information.
 *
 * Placeholders: replace the values marked "TODO — replace" with your real
 * details. Nothing here invents experience, clients, or results.
 */

export const site = {
  name: "Jakaria Akber",
  initials: "JA",
  title:
    "AI Automation Developer | Python Developer | Workflow Automation Specialist",
  shortTitle: "AI Automation Developer",
  // Known email. Change it here if you prefer a different professional email.
  email: "mdjakariaakber@gmail.com",
  // TODO — replace with your real location, e.g. "Dhaka, Bangladesh".
  location: "Your Location",
  // TODO — replace with your real profile URLs, e.g. "https://github.com/your-username".
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
  profilePhoto: "/images/jakaria-akber-profile.jpg",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://jakaria-akber.vercel.app",

  hero: {
    headline: "I Build Intelligent Automations That Save Time and Scale Businesses.",
    description:
      "I focus on building practical AI-powered automations and Python solutions that help businesses reduce repetitive work, improve efficiency, and streamline operations.",
    intro:
      "I help businesses, startups, and agencies turn repetitive manual work into reliable automated workflows — using Python, n8n, and AI tools.",
    availability: "Available for freelance projects and remote opportunities",
  },

  about: {
    paragraphs: [
      "I'm Jakaria Akber, an AI automation and Python developer. I focus on practical automation: taking a repetitive business process, understanding how it actually works today, and rebuilding it as a workflow that runs reliably with less manual effort.",
      "My interest is in AI and automation that earns its keep — tools that save real time, reduce errors, and give small teams leverage. I work with Python, n8n, APIs, and LLM-powered tools, and I document what I build so it can be maintained and improved.",
      "I'm currently building my portfolio one project at a time. The projects in the roadmap below are the ones I'm actively working on or planning next. I only mark a project Completed once it is built, tested, and working — I don't present planned work as finished work.",
    ],
    focus: [
      "Practical automation over demos",
      "Clean, maintainable code",
      "Security-conscious development",
      "Clear documentation",
      "Honest communication about what a solution can and cannot do",
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type ServiceStatus = "Available" | "In Progress" | "Coming Soon";

export interface Service {
  title: string;
  description: string;
  problem: string;
  technologies: string[];
  status: ServiceStatus;
}

export const services: Service[] = [
  {
    title: "AI Workflow Automation",
    description:
      "Design and build workflows that use AI to handle routine decisions, drafting, and classification — with a human in the loop where it matters.",
    problem:
      "Teams spend hours every day on routine messages, triage, and drafting that follow predictable patterns.",
    technologies: ["Python", "n8n", "LLM APIs", "Webhooks"],
    status: "Available",
  },
  {
    title: "Business Process Automation",
    description:
      "Map a manual business process end to end, then automate the repetitive steps so the process runs consistently and measurably.",
    problem:
      "Manual processes are slow, error-prone, and hard to scale as a business grows.",
    technologies: ["Python", "n8n", "APIs"],
    status: "Available",
  },
  {
    title: "Python Automation Scripts",
    description:
      "Focused Python scripts that handle files, spreadsheets, data cleanup, and scheduled tasks — small tools that save time every day.",
    problem:
      "Repetitive computer tasks eat up hours that could go to work that actually needs a person.",
    technologies: ["Python", "APIs", "JSON"],
    status: "Available",
  },
  {
    title: "API Integration",
    description:
      "Connect the tools a business already uses so data flows between them instead of being copied by hand.",
    problem:
      "Disconnected tools mean the same data is entered in several places — and goes out of sync.",
    technologies: ["APIs", "JSON", "Webhooks", "Python"],
    status: "Available",
  },
  {
    title: "n8n Workflow Development",
    description:
      "Build and maintain n8n workflows that connect apps, automate handoffs, and handle errors and logging properly.",
    problem:
      "Workflows built without error handling fail silently and are hard to trust or fix.",
    technologies: ["n8n", "Webhooks", "APIs"],
    status: "Available",
  },
  {
    title: "AI Chatbot Integration",
    description:
      "Add an AI assistant to a website or workflow that answers common questions and routes complex issues to a human.",
    problem:
      "Customers wait for answers to questions that could be answered instantly, and support teams get overloaded.",
    technologies: ["LLM APIs", "Python", "Webhooks"],
    status: "In Progress",
  },
  {
    title: "Data Processing Automation",
    description:
      "Automate collecting, cleaning, and organizing business data, and generate structured reports on a schedule.",
    problem:
      "Reports take hours to assemble by hand, and the numbers are only as reliable as the last copy-paste.",
    technologies: ["Python", "SQL", "APIs"],
    status: "Coming Soon",
  },
];

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { category: "Programming", skills: ["Python"] },
  { category: "Automation", skills: ["n8n", "Workflow Automation"] },
  { category: "AI", skills: ["LLM APIs", "AI Integration"] },
  { category: "Backend", skills: ["APIs", "JSON", "Webhooks"] },
  { category: "Tools", skills: ["Git", "GitHub", "VS Code"] },
];

export const whyWorkWithMe: { title: string; description: string }[] = [
  {
    title: "Problem-solving mindset",
    description:
      "I start from the business problem, not the tool — the automation has to solve something real.",
  },
  {
    title: "Practical automation solutions",
    description:
      "I build solutions sized to the problem: simple where simple works, more capable where it is needed.",
  },
  {
    title: "Clean and maintainable code",
    description:
      "Code that is readable, organised, and easy for someone else to pick up and maintain.",
  },
  {
    title: "Security-conscious development",
    description:
      "Secrets stay on the server, inputs are validated, and access follows least privilege.",
  },
  {
    title: "Transparent communication",
    description:
      "Clear updates on progress, blockers, and what is realistic — including when something is not ready yet.",
  },
  {
    title: "Clear documentation",
    description:
      "Every workflow comes with documentation on how it works and how to run it.",
  },
  {
    title: "Continuous improvement",
    description:
      "I monitor, test, and refine automations after deployment instead of shipping and disappearing.",
  },
  {
    title: "Focus on business value",
    description:
      "Success is measured in time saved and errors avoided — not in how impressive the tooling looks.",
  },
];

export const processSteps: { title: string; description: string }[] = [
  {
    title: "Understand the Business Problem",
    description:
      "We talk through the process as it works today — who does it, how long it takes, and where it breaks.",
  },
  {
    title: "Analyze the Existing Process",
    description:
      "I map the current steps, inputs, and edge cases, and identify which parts are worth automating first.",
  },
  {
    title: "Design the Automation",
    description:
      "A clear plan: the workflow, the tools, where a human stays in the loop, and how errors are handled.",
  },
  {
    title: "Build and Test",
    description:
      "I build the solution and test it against real examples, including the awkward cases — not just the happy path.",
  },
  {
    title: "Deploy the Solution",
    description:
      "The automation goes live with documentation, and the people who use it know how it works.",
  },
  {
    title: "Monitor and Improve",
    description:
      "We watch how it performs, fix issues, and improve it as the business changes.",
  },
];
