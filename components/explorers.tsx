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
