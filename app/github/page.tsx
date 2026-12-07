import { ArrowUpRight, FolderGit2, Github } from "lucide-react";
import { PageIntro } from "@/components/common";
import { profile } from "@/lib/content";
export const metadata = {
  title: "GitHub activity",
  description:
    "Selected public repositories by Shweta Gore, with languages and original project links.",
};
const repositories = [
  {
    title: "Sovereign Multi-Agent Oversight",
    repository: "sovereign-multi-agent-oversight",
    language: "Python",
    text: "A policy compiler, authorization gateway and risk monitor for multi-agent AI systems.",
  },
  {
    title: "Privora",
    language: "TypeScript",
    text: "Confidential invoice financing with encrypted invoice fields, sealed offers and escrow settlement.",
  },
  {
    title: "SpendSmart",
    language: "JavaScript",
    text: "Expense tracking, spending insights and WhatsApp nudges in a personal finance dashboard.",
  },
  {
    title: "Taskflow",
    language: "JavaScript",
    text: "A browser-based task manager with categories, due dates, filters and local storage.",
  },
];
export default function GitHubPage() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Source repositories"
        title="GitHub activity"
        description="A curated selection of public code from my GitHub profile."
      />
      <a className="btn primary" href={profile.github}>
        <Github size={17} /> @shwetagore16
      </a>
      <h2 className="block-title">Selected repositories</h2>
      <div className="repo-list">
        {repositories.map((r) => (
          <a
            className="repo panel"
            key={r.title}
            href={profile.github + "/" + (r.repository ?? r.title)}
          >
            <FolderGit2 size={23} />
            <div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <small className={"language " + r.language}>
                <i />
                {r.language}
              </small>
            </div>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
      <h2 className="block-title">Selected contribution</h2>
      <div className="panel">
        <div className="eyebrow">ChronoNet</div>
        <h3>Interactive migration dashboard</h3>
        <p>
          A dashboard contribution to the team’s AWS Spot migration project.
        </p>
        <a
          className="text-link"
          href="https://github.com/dikshachavan3205/cc-course-project/commit/8a67fe585550eb5d494cfa8d8a019dd629937f4f"
        >
          View commit on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
