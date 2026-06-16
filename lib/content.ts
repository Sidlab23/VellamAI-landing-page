// Central content/data for the FlowWiseAI landing page.
// Edit copy here; components map over these arrays.

// TODO: replace with the real GitHub Releases asset URL once the desktop app
// (D:\FlowWiseAI-Desktop) is pushed and its first Release is published.
export const DOWNLOAD_URL =
  "https://github.com/your-username/FlowWiseAI-Desktop/releases/latest/download/FlowWiseAI-Setup.exe";

export const nav = {
  wordmark: "FlowWiseAI",
  links: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Use cases", href: "#use-cases" },
  ],
  cta: { label: "Download", href: DOWNLOAD_URL },
};

export const hero = {
  eyebrow: "Autonomous browser agent",
  headline: "Your AI agent that actually uses the web.",
  accentLine: "It doesn't just chat — it browses, clicks, and gets things done.",
  subheadline:
    "Give FlowWiseAI a goal in plain English. It reasons step-by-step, drives a real browser to navigate, click, type, and extract data — and pauses for your approval before anything sensitive.",
  primaryCta: { label: "Download for Windows", href: DOWNLOAD_URL },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  modelTags: ["Local via Ollama", "Cloud via Grok (xAI)"],
};

// Animated mock-terminal script. `type` drives the color of each line.
export type TerminalLineType =
  | "command"
  | "thought"
  | "action"
  | "observation"
  | "approval";

export interface TerminalLine {
  type: TerminalLineType;
  text: string;
}

export const terminalScript: TerminalLine[] = [
  { type: "command", text: 'flowwise run "Find the cheapest 1TB NVMe SSD and add it to my cart"' },
  { type: "thought", text: "I should compare prices across major retailers before buying." },
  { type: "action", text: "navigate → newegg.com/p/1tb-nvme-ssd" },
  { type: "observation", text: "Page loaded. 24 matching SSDs found." },
  { type: "thought", text: "Sort by price, low to high, and read the top result." },
  { type: "action", text: 'click → "Price: Low to High"' },
  { type: "observation", text: "Cheapest 1TB: $63.99 — Acme NVMe Gen4." },
  { type: "thought", text: "Cross-check a second retailer to be sure." },
  { type: "action", text: "navigate → amazon.com" },
  { type: "observation", text: "Same model listed at $58.49. Amazon wins." },
  { type: "thought", text: "Add it to the cart, then stop before checkout." },
  { type: "action", text: 'click → "Add to Cart"' },
  { type: "approval", text: "Approval required before checkout — awaiting your confirmation." },
];

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
}

export const features: Feature[] = [
  {
    title: "Real browser control",
    description:
      "Navigates, clicks, types, and extracts from live websites — not just a chat box pretending to act.",
    icon: "browser",
  },
  {
    title: "Multi-model",
    description:
      "Runs on local models via Ollama or cloud models like Grok (xAI). Pick speed, cost, or privacy.",
    icon: "layers",
  },
  {
    title: "Human-in-the-loop safety",
    description:
      "Asks for your approval before purchases, logins, form submissions, or OTP entry. You stay in control.",
    icon: "shield",
  },
  {
    title: "Live task streaming",
    description:
      "Watch the agent's reasoning and browser actions in real time as they happen, step by step.",
    icon: "activity",
  },
  {
    title: "Goal-driven",
    description:
      "Describe what you want in plain English. The agent figures out the steps and executes them.",
    icon: "target",
  },
];

export interface Step {
  number: string;
  title: string;
  description: string;
}

export const steps: Step[] = [
  {
    number: "01",
    title: "Give it a goal",
    description:
      "Type what you want done in plain English — research a topic, compare prices, fill a form, or pull structured data.",
  },
  {
    number: "02",
    title: "The agent reasons and acts",
    description:
      "It thinks step-by-step (Thought → Action → Observation) and drives a real browser to navigate, click, type, and extract.",
  },
  {
    number: "03",
    title: "You approve sensitive steps",
    description:
      "Before any purchase, login, submission, or OTP entry, it pauses and waits for your explicit confirmation.",
  },
];

export interface UseCase {
  title: string;
  description: string;
  icon: IconName;
}

export const useCases: UseCase[] = [
  {
    title: "Web research",
    description: "Gather, read, and synthesize information across many sites into one answer.",
    icon: "search",
  },
  {
    title: "Price comparison",
    description: "Check the same item across multiple retailers and surface the best deal.",
    icon: "tag",
  },
  {
    title: "Automated form-filling",
    description: "Complete repetitive web forms accurately, pausing before any submission.",
    icon: "form",
  },
  {
    title: "Structured data extraction",
    description: "Pull clean, structured records from messy pages — ready to export.",
    icon: "database",
  },
];

export const finalCta = {
  heading: "Stop describing the web. Start using it.",
  subheading:
    "Point FlowWiseAI at a goal and watch it work — safely, transparently, and on your terms.",
  primaryCta: { label: "Download for Windows", href: DOWNLOAD_URL },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
};

export const footer = {
  wordmark: "FlowWiseAI",
  tagline: "An autonomous AI agent that actually uses the web.",
  columns: [
    {
      heading: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Use cases", href: "#use-cases" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "Security", href: "#" },
      ],
    },
  ],
};

// Icon identifiers — rendered by components/ui/Icon.tsx
export type IconName =
  | "browser"
  | "layers"
  | "shield"
  | "activity"
  | "target"
  | "search"
  | "tag"
  | "form"
  | "database";
