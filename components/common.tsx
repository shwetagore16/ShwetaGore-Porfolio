import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FolderCode,
  ShieldCheck,
  Layers3,
  Cpu,
  Wallet,
  Network,
  Trophy,
} from "lucide-react";
import { profile, type Project } from "@/lib/content";
import { ProjectArt } from "./project-art";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>
        {title}
        <span className="blue">.</span>
      </h1>
      <p className="lede">{description}</p>
    </div>
  );
}
export function Socials({ email }: { email: string }) {
  return (
    <div className="socials">
      <a href={profile.github}>
        <Github />
        GitHub
        <ArrowUpRight className="external-mark" />
      </a>
      <a href={profile.linkedin}>
        <Linkedin />
        LinkedIn
        <ArrowUpRight className="external-mark" />
      </a>
      {email ? (
        <a href={"mailto:" + email}>
          <Mail />
          Email
          <ArrowUpRight className="external-mark" />
        </a>
      ) : (
        <Link prefetch={false} href="/contact">
          <Mail />
          Contact
        </Link>
      )}
    </div>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function ProjectCard({
  project,
  heading: Heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  const Icon =
    {
      "log-sentinel": ShieldCheck,
      "sovereign-multi-agent-oversight": Network,
      privora: Layers3,
      spendsmart: Wallet,
      chrononet: Cpu,
    }[project.slug] || FolderCode;
  return (
    <article className="project-card">
      <div className="cover">
        <ProjectArt slug={project.slug} />
        <span className="cover-label">
          <Icon size={12} />
          {project.category}
        </span>
      </div>
      <div className="project-copy">
        <Heading>
          <Link
            prefetch={false}
            href={"/projects/" + project.slug}
            aria-label={"Read " + project.title + " case study"}
          >
            {project.title}
            <ArrowUpRight size={20} />
          </Link>
        </Heading>
        <p>{project.description}</p>
        <Tags items={project.tools.slice(0, 3)} />
        {project.slug === "log-sentinel" && (
          <small className="award-inline">
            <Trophy size={13} />
            1st place · RESONANCE 2K26
          </small>
        )}
      </div>
    </article>
  );
}
