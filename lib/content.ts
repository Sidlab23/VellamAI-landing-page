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
    { label: "Internals", href: "#architecture" },
    { label: "Use cases", href: "#use-cases" },
    { label: "Security", href: "#security" },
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
  {
    title: "Encrypted & local",
    description:
      "Credentials, sessions, and task history are encrypted at rest and stay on your own machine — never uploaded to a server.",
    icon: "lock",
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

export interface SecurityGroup {
  title: string;
  icon: IconName;
  points: string[];
}

export const security: SecurityGroup[] = [
  {
    title: "Encrypted vault at rest",
    icon: "lock",
    points: [
      "A DPAPI-encrypted vault binds every login, API key, and profile to your OS user and machine.",
      "It's the same mechanism Chrome and Edge use — no master password to type each session.",
      "On non-Windows systems a Fernet (AES-128-CBC + HMAC) vault is the fallback.",
    ],
  },
  {
    title: "Secrets in memory only",
    icon: "shield",
    points: [
      "Decrypted secrets exist only in memory while a request runs — never written to disk.",
      "The model never sees real secrets; they're passed as placeholders like amazon_password.",
      "The browser fills the real value at typing time and redacts it from the model's history.",
    ],
  },
  {
    title: "Scoped & write-only",
    icon: "tag",
    points: [
      "Every credential is domain-scoped — only offered on its own matching site.",
      "That scoping is the recommended defense against prompt-injection exfiltration.",
      "A write-only API returns only has_password / has_value flags, never the secret itself.",
    ],
  },
  {
    title: "Keys & network",
    icon: "activity",
    points: [
      "Provider API keys stay server-side, resolved from the vault and proxied over HTTPS.",
      "Local-first: with local Ollama your site passwords never leave the machine.",
      "The backend binds to localhost (127.0.0.1) and isn't exposed to the network.",
    ],
  },
  {
    title: "Human-in-the-loop",
    icon: "check",
    points: [
      "Confirm before ordering — explicit Yes/No with the exact item and total before any payment.",
      "OTP and 2FA codes are never guessed — the agent pauses, asks you, and uses it once.",
      "Missing logins are requested mid-run and saved encrypted — accounts are never invented.",
    ],
  },
  {
    title: "Repo hygiene",
    icon: "database",
    points: [
      "vault.enc, the Fernet key, *.db, and .env are all kept out of version control.",
      "No secrets are hardcoded, placed in .env, or printed to logs.",
      "Credentials live only in the encrypted vault — nowhere else in the codebase.",
    ],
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
  | "database"
  | "lock"
  | "check";
