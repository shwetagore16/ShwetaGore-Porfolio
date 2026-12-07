export const profile = {
  name: "Shweta Gore",
  github: "https://github.com/shwetagore16",
  linkedin: "https://www.linkedin.com/in/shweta-gore-3b26a4329/",
  resume: "/Shweta-Gore-Resume.pdf",
  degree: "B.Tech in Computer Science Engineering",
  specialization: "Internet of Things, Cyber Security & Blockchain Technology",
  institute: "Vishwakarma Institute of Technology, Pune",
};

export const skills = {
  Programming: ["C++", "Python", "JavaScript", "TypeScript"],
  Cybersecurity: [
    "Nmap",
    "Snort",
    "OWASP ZAP",
    "OpenSSL",
    "Network security",
    "Vulnerability assessment",
    "Secure coding",
  ],
  Development: ["React", "Next.js", "Node.js", "HTML", "CSS", "Tailwind CSS"],
  "Cloud & DevOps": ["AWS", "Docker", "Git", "GitHub", "Linux", "WSL"],
  Blockchain: ["Solidity", "Algorand", "Smart contracts"],
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  problem: string;
  solution: string;
  contribution: string;
  challenge: string;
  steps: { title: string; text: string }[];
  architectureLabel: string;
  repo?: string;
  demo?: string;
  image?: string;
  evidence: { name: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "log-sentinel",
    title: "Log Sentinel",
    category: "Cybersecurity",
    description:
      "An offline log analysis system that uncovers suspicious sign-in patterns in server logs.",
    tools: ["Isolation Forest", "Rule-based detection", "Log analysis"],
    problem:
      "A single failed sign-in tells an analyst very little. Patterns across many log events can reveal brute-force attempts, credential stuffing and account misuse.",
    solution:
      "Log Sentinel combines Isolation Forest with rule-based and statistical detection to surface suspicious patterns for review. Analysis runs offline.",
    contribution:
      "I worked as part of Team Supes on Log Sentinel. We placed first in the Cybersecurity Domain at RESONANCE 2K26, VIT Pune. Individual module ownership has not been documented here.",
    challenge:
      "Known attack patterns and unusual activity call for different detection methods. The project combines explicit rules with statistical checks and anomaly detection. A labelled evaluation set and accuracy figures are unavailable.",
    architectureLabel: "Detection workflow",
    steps: [
      {
        title: "Server logs",
        text: "Server log records provide the events examined by the offline analysis system.",
      },
      {
        title: "Detection",
        text: "Isolation Forest identifies outliers. Rules and statistical analysis look for patterns associated with suspicious activity.",
      },
      {
        title: "Security report",
        text: "The findings are brought together in a report for a human reviewer.",
      },
    ],
    repo: "https://github.com/Adi-Evolve/sentinel",
    evidence: [
      {
        name: "Sample security report (PDF)",
        url: "https://github.com/Adi-Evolve/sentinel/blob/main/data/demo_logs/sample_soc_report.pdf",
      },
      { name: "Team member account", url: profile.linkedin },
    ],
  },
  {
    slug: "sovereign-multi-agent-oversight",
    title: "Sovereign Multi-Agent Oversight",
    category: "AI governance",
    description:
      "A policy gateway for AI agents that checks tool requests, records decisions and flags changes in agent behavior.",
    tools: ["Python", "Open Policy Agent", "NATS", "PostgreSQL", "Ed25519", "NetworkX"],
    problem:
      "An agent may have access to a tool and still lack permission to use it for a particular task. When several agents collaborate, an operator also needs a record of who requested each action and why it was allowed.",
    solution:
      "PolicyIQ compiles governance rules into Rego policies. The PRUTL gateway verifies agent identity and evaluates requests against those policies. KALKI consumes decision events to track changes in behavior across agents.",
    contribution:
      "I implemented PRUTL’s identity registry and token handling, integrated the gateway with Open Policy Agent, and added audit logging, NATS event publishing and rate limiting.",
    challenge:
      "If the policy service goes offline, the gateway loses the information it needs to authorize an action. PRUTL denies the request in that case. For later review, each audit record includes a hash linking it to the preceding record.",
    architectureLabel: "From policy to oversight",
    steps: [
      {
        title: "Compile policy",
        text: "PolicyIQ extracts clauses from governance documents and packages the resulting Rego rules for Open Policy Agent.",
      },
      {
        title: "Check a request",
        text: "PRUTL verifies the agent’s proof of possession and asks Open Policy Agent to evaluate the requested action.",
      },
      {
        title: "Record the decision",
        text: "PRUTL writes a hash-linked audit record and publishes a decision event over NATS.",
      },
      {
        title: "Monitor behavior",
        text: "KALKI consumes the events, updates agent risk scores and uses a graph of agent interactions to look for coordinated behavior.",
      },
    ],
    repo: profile.github + "/sovereign-multi-agent-oversight",
    evidence: [
      {
        name: "My PRUTL implementation",
        url: profile.github + "/sovereign-multi-agent-oversight/commit/7ab5b01d55d7804cbaf859716eaec28c1617db66",
      },
      {
        name: "Architecture and authorization flow",
        url: profile.github + "/sovereign-multi-agent-oversight/blob/main/docs/architecture/overview.md",
      },
    ],
  },
  {
    slug: "privora",
    title: "Privora",
    category: "Blockchain",
    description:
      "A confidential invoice-financing protocol that keeps invoice terms and competing bids private.",
    tools: ["Solidity", "Fhenix CoFHE", "React", "Node.js", "MongoDB"],
    problem:
      "Public invoice financing can expose the amount a business needs and the terms lenders are prepared to offer.",
    solution:
      "Privora uses encrypted invoice fields and sealed financing offers. Smart contracts compare bids, while a separate escrow handles settlement. A Node.js indexer stores public event metadata in MongoDB for the interface.",
    contribution:
      "I helped integrate the dashboard, file-upload and invoice-upload work by merging those contributions into the project repository.",
    challenge:
      "The interface needs searchable activity while the financial terms remain confidential. The indexer maintains a public metadata feed and keeps encrypted values in the contract workflow.",
    architectureLabel: "Invoice and offer workflow",
    steps: [
      {
        title: "React client",
        text: "The client seals sensitive invoice fields before registering the invoice.",
      },
      {
        title: "InvoiceRegistry",
        text: "The registry records encrypted invoice fields using Fhenix CoFHE.",
      },
      {
        title: "OfferMarket",
        text: "Lenders submit sealed offers. Encrypted comparison supports the selection of the winning bid.",
      },
      {
        title: "Escrow",
        text: "A separate escrow contract handles plaintext settlement. That step has different privacy properties from the bid comparison.",
      },
    ],
    repo: profile.github + "/Privora",
    demo: "https://privora-neon.vercel.app/",
    image: "/privora-dashboard.webp",
    evidence: [
      {
        name: "Dashboard integration",
        url: profile.github + "/Privora/pull/10",
      },
      {
        name: "Invoice upload integration",
        url: profile.github + "/Privora/pull/7",
      },
    ],
  },
  {
    slug: "spendsmart",
    title: "SpendSmart",
    category: "Software engineering",
    description:
      "A personal finance platform for expense tracking, spending insights and timely WhatsApp nudges.",
    tools: [
      "React",
      "Tailwind CSS",
      "Google Gemini API",
      "Express",
      "Algorand",
    ],
    problem:
      "A list of past transactions gives little guidance when someone is approaching their spending limit.",
    solution:
      "SpendSmart connects an expense dashboard to a daily-limit workflow. Gemini provides spending insights. WhatsApp nudges use Twilio, with an optional Algorand commitment feature.",
    contribution:
      "I published the project in my GitHub repository. The public history does not establish individual ownership of each feature.",
    challenge:
      "Tracking and interventions serve different needs. The dashboard keeps expenses visible while the insight and notification features give the user separate ways to act on that information.",
    architectureLabel: "Expense tracking workflow",
    steps: [
      {
        title: "Expense entry",
        text: "The React interface collects the user's expense information and displays recent spending.",
      },
      {
        title: "Express API",
        text: "The backend processes expense information and checks daily spending limits.",
      },
      {
        title: "Insights & nudges",
        text: "Gemini generates spending insights. Twilio provides the separate WhatsApp notification path.",
      },
    ],
    repo: profile.github + "/SpendSmart",
    image: "/spendsmart-dashboard.webp",
    evidence: [
      {
        name: "Project documentation",
        url: profile.github + "/SpendSmart#readme",
      },
    ],
  },
  {
    slug: "chrononet",
    title: "ChronoNet",
    category: "Cloud computing",
    description:
      "A checkpoint-and-restore workflow for migrating workloads across AWS Spot instances.",
    tools: ["AWS EC2", "Amazon S3", "CloudWatch", "EventBridge", "SNS"],
    problem:
      "An interrupted Spot instance can take in-progress work with it. A replacement instance needs a recoverable record of that work.",
    solution:
      "ChronoNet checkpoints workload state to S3 and restores it on a replacement instance. CloudWatch collects CPU activity, while EventBridge and SNS route interruption notices.",
    contribution:
      "I rebuilt the interactive migration dashboard, implemented the CloudWatch CPU collector and added the checkpoint-status API.",
    challenge:
      "Unrelated objects under a shared S3 prefix could break recovery. Filtering the candidates to JSON checkpoint keys prevented the restore process from selecting another artifact.",
    architectureLabel: "Migration workflow",
    steps: [
      {
        title: "Spot workload",
        text: "A workload runs on an EC2 Spot instance and produces state that can be checkpointed.",
      },
      {
        title: "S3 checkpoint",
        text: "Workload state is persisted to S3 so that it can survive the loss of the original instance.",
      },
      {
        title: "Replacement",
        text: "The migration workflow provisions a replacement instance for the interrupted workload.",
      },
      {
        title: "Restore",
        text: "The replacement resumes from the last available checkpoint.",
      },
    ],
    repo: "https://github.com/dikshachavan3205/cc-course-project",
    evidence: [
      {
        name: "Dashboard contribution",
        url: "https://github.com/dikshachavan3205/cc-course-project/commit/8a67fe585550eb5d494cfa8d8a019dd629937f4f",
      },
      {
        name: "Original architecture diagram",
        url: "https://github.com/dikshachavan3205/cc-course-project/blob/main/docs/architecture_diagram.png",
      },
    ],
  },
];

export const achievements = [
  {
    label: "1st place",
    title: "RESONANCE 2K26",
    detail: "Cybersecurity Domain · VIT Pune",
    text: "Team Supes presented Log Sentinel, an offline security log analysis system.",
    year: "2026",
  },
  {
    label: "1st runner-up",
    title: "Hackspiration’26",
    detail: "MLSC · VIT Pune",
    text: "Team recognition at the Hackspiration’26 hackathon.",
    year: "2026",
  },
  {
    label: "Leadership",
    title: "PR Head, VICSTA",
    detail: "Vishwakarma Institute of Technology, Pune",
    text: "Public relations leadership within the VIT Pune student community.",
    year: "",
  },
];

export const labTopics = [
  [
    "Nmap network reconnaissance",
    "Document the inventory of an authorized network and reconcile expected services with observed exposure.",
  ],
  [
    "Vulnerability scanning",
    "Record a defensive inventory review, scanner limitations and remediation decisions.",
  ],
  [
    "Firewall configuration",
    "Compare intended access policy with observed allowed and denied traffic.",
  ],
  [
    "Password security",
    "Document password storage, salting and defensive policy choices using synthetic credentials.",
  ],
  [
    "OpenSSL encryption",
    "Record a local encryption and decryption exercise with non-sensitive sample data.",
  ],
  [
    "Snort intrusion detection",
    "Review how a sensor classifies recorded traffic and document false positives.",
  ],
  [
    "OWASP ZAP testing",
    "Review passive findings from an authorized web application and record defensive fixes.",
  ],
  [
    "Secure coding",
    "Document an input-validation or output-encoding improvement with a regression check.",
  ],
  [
    "Cryptography experiments",
    "Explore how changes to sample input affect a cryptographic hash.",
  ],
] as const;

export const articleCategories = [
  "Cybersecurity",
  "Networking",
  "Operating Systems",
  "Programming",
  "Cloud Computing",
  "Blockchain",
  "Learning notes",
  "Project insights",
];
export const pages = [
  { href: "/", title: "Overview", group: "Workspace" },
  { href: "/projects", title: "Projects", group: "Workspace" },
  { href: "/lab", title: "Security lab", group: "Workspace" },
  { href: "/skills", title: "Skills & stack", group: "Workspace" },
  { href: "/writing", title: "Technical notes", group: "Workspace" },
  { href: "/about", title: "About me", group: "Profile" },
  { href: "/achievements", title: "Achievements", group: "Profile" },
  { href: "/github", title: "GitHub activity", group: "Profile" },
  { href: "/contact", title: "Contact", group: "Profile" },
  { href: "/quick-view", title: "Recruiter view", group: "Profile" },
] as const;
