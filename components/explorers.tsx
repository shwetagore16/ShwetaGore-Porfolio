"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  ChevronDown,
  CodeXml,
  Cpu,
  FileText,
  GitBranch,
  Layers3,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  articleCategories,
  labTopics,
  projects,
  skills,
  type Project,
} from "@/lib/content";
import { ProjectCard, Tags } from "./common";
import { articles } from "@/lib/articles";

function Filters({
  values,
  active,
  setActive,
  label,
}: {
  values: string[];
  active: string;
  setActive: (v: string) => void;
  label: string;
}) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {values.map((v) => (
        <button
          aria-pressed={active === v}
          key={v}
          onClick={() => setActive(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function ProjectExplorer() {
  const [category, setCategory] = useState("All projects");
  return (
    <>
      <Filters
        values={["All projects", ...projects.map((p) => p.category)]}
        active={category}
        setActive={setCategory}
        label="Filter projects by field"
      />
      <div className="project-grid">
        {projects
          .filter((p) => category === "All projects" || p.category === category)
          .map((p) => (
            <ProjectCard project={p} key={p.slug} heading="h2" />
          ))}
      </div>
    </>
  );
}

export function Architecture({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  return (
    <section className="architecture panel">
      <div className="subhead">
        <GitBranch size={17} />
        {project.architectureLabel}
      </div>
      <p>Select a component to inspect its role.</p>
      <div className="flow" role="group" aria-label="Architecture components">
        {project.steps.map((s, i) => (
          <div className="flow-step" key={s.title}>
            {i > 0 && <ArrowRight aria-hidden size={17} />}
            <button
              aria-pressed={index === i}
              aria-controls="node-information"
              onClick={() => setIndex(i)}
            >
              {s.title}
            </button>
          </div>
        ))}
      </div>
      <div id="node-information" aria-live="polite" className="node-info">
        <strong>{project.steps[index].title}</strong>
        <p>{project.steps[index].text}</p>
      </div>
    </section>
  );
}

export function SkillExplorer() {
  const [category, setCategory] = useState("All skills");
  const Icons = [Braces, ShieldCheck, CodeXml, Cpu, Layers3];
  return (
    <>
      <Filters
        values={["All skills", ...Object.keys(skills)]}
        active={category}
        setActive={setCategory}
        label="Filter technologies by category"
      />
      <div className="content-grid">
        {Object.entries(skills).map(([group, items], i) => {
          if (category !== "All skills" && category !== group) return null;
          const Icon = Icons[i];
          return (
            <section className="panel skill-card" key={group}>
              <span className="tile-icon">
                <Icon size={21} />
              </span>
              <h2>{group}</h2>
              <Tags items={items} />
            </section>
          );
        })}
      </div>
    </>
  );
}

const labFields = [
  ["Objective", "Define the question and scope."],
  ["Lab environment", "Record the authorized environment and its constraints."],
  ["Tools and technologies", "List the tools and versions used."],
  ["Methodology", "Describe the completed procedure and controls."],
  ["Observations", "Attach redacted output, diagrams or screenshots."],
  ["Findings", "Summarize what the observed evidence supports."],
  [
    "Mitigation and lessons learned",
    "Record fixes, follow-up checks and remaining questions.",
  ],
];
export function LabNotebook() {
  const [filter, setFilter] = useState("All entries");
  return (
    <>
      <Filters
        values={["All entries", "Project record", "Templates"]}
        active={filter}
        setActive={setFilter}
        label="Filter notebook entries"
      />
      {filter !== "Templates" && (
        <details className="notebook verified">
          <summary>
            <span className="tile-icon">
              <GitBranch size={20} />
            </span>
            <span>
              <small>Project record · Secure coding</small>
              <strong>Selecting a valid recovery checkpoint</strong>
            </span>
            <ChevronDown size={17} />
          </summary>
          <div className="record-body">
            <p>
              This entry summarizes the ChronoNet team’s documented recovery
              fix. The source does not identify the individual who made this
              fix.
            </p>
            {[
              [
                "Objective",
                "Prevent a workload restore from choosing an unrelated object.",
              ],
              [
                "Lab environment",
                "ChronoNet’s EC2 Spot migration workflow and S3 checkpoint storage.",
              ],
              [
                "Tools and technologies",
                "Amazon EC2, Amazon S3 and the project’s recovery code.",
              ],
              [
                "Methodology",
                "The project’s migration audit examined how recovery selected an object from the checkpoint prefix.",
              ],
              [
                "Observations",
                "The prefix could contain files other than checkpoints.",
              ],
              [
                "Findings",
                "Selecting a non-checkpoint artifact could break recovery.",
              ],
              [
                "Mitigation and lessons learned",
                "The team filtered candidates to JSON checkpoint keys. A shared storage location alone was insufficient to identify a restorable artifact.",
              ],
            ].map(([k, v]) => (
              <div key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </div>
            ))}
            <Link href="/projects/chrononet" className="text-link">
              ChronoNet case study <ArrowUpRight size={14} />
            </Link>
          </div>
        </details>
      )}
      {filter !== "Project record" && (
        <>
          <h2 className="block-title">Practical templates</h2>
          <p className="section-description">
            These are notebook outlines. Completed run records and observations
            have yet to be added.
          </p>
          <div className="notebook-list">
            {labTopics.map(([name, prompt]) => (
              <details key={name} className="notebook">
                <summary>
                  <FileText size={17} />
                  <strong>{name}</strong>
                  <span className="mini-tag">Template</span>
                  <ChevronDown size={16} />
                </summary>
                <div className="record-body">
                  <p>{prompt}</p>
                  <dl>
                    {labFields.map(([field, text]) => (
                      <div key={field}>
                        <dt>{field}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </details>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export function WritingExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const matched = articles.filter(
    (article) =>
      (category === "All categories" || category === article.category) &&
      (article.title + " " + article.summary)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="writing-controls">
        <label className="searchbox">
          <Search size={17} />
          <input
            aria-label="Search articles"
            placeholder="Search notes…"
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="select-wrap">
          <select
            aria-label="Filter article category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {["All categories", ...articleCategories].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      {matched.length ? (
        matched.map((article) => (
          <Link
            key={article.slug}
            className="article-card panel"
            href={"/writing/" + article.slug}
          >
            <span className="mini-tag">{article.status}</span>
            <h2>{article.title}</h2>
            <p>{article.summary}</p>
            <span className="text-link">
              {article.category} <ArrowUpRight size={15} />
            </span>
          </Link>
        ))
      ) : (
        <div className="empty panel" role="status">
          <FileText size={24} />
          <h2>No matching notes</h2>
          <p>Try a different category or search term.</p>
          <button
            className="btn"
            onClick={() => {
              setQuery("");
              setCategory("All categories");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}
