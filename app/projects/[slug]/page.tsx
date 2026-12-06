import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/content";
import { Architecture } from "@/components/explorers";
import { Eyebrow, Tags } from "@/components/common";
import { ProjectArt } from "@/components/project-art";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project?.title || "Project unavailable",
    description: project?.description,
    openGraph: { title: project?.title, description: project?.description },
  };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <article className="page-pad case-study">
      <Link href="/projects" className="return-link">
        <ChevronLeft size={15} />
        Project index
      </Link>
      <Eyebrow>{project.category} / Case study</Eyebrow>
      <h1>
        {project.title}
        <span className="blue">.</span>
      </h1>
      <p className="lede">{project.description}</p>
      <div className="actions">
        {project.repo && (
          <a className="btn primary" href={project.repo}>
            <Github size={16} />
            Source repository
          </a>
        )}
        {project.demo && (
          <a className="btn" href={project.demo}>
            <ExternalLink size={15} />
            Live deployment
          </a>
        )}
      </div>
      <div className="case-cover">
        <ProjectArt slug={slug} />
      </div>
      <div className="case-columns">
        <div>
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </div>
        <div>
          <h2>The solution</h2>
          <p>{project.solution}</p>
        </div>
      </div>
      <Architecture project={project} />
      <div className="case-columns">
        <div>
          <h2>My contribution</h2>
          <p>{project.contribution}</p>
        </div>
        <div>
          <h2>Technical challenge</h2>
          <p>{project.challenge}</p>
        </div>
      </div>
      <h2>Technologies</h2>
      <Tags items={project.tools} />
      {project.image && (
        <figure className="project-screenshot">
          <Image
            width={1400}
            height={slug === "privora" ? 700 : 668}
            src={project.image}
            alt={project.title + " dashboard from the project repository"}
            sizes="(max-width: 800px) 92vw, 900px"
          />
          <figcaption>
            Dashboard screenshot from the project repository.
          </figcaption>
        </figure>
      )}
      <div className="source-list">
        <h2>Project evidence</h2>
        {project.evidence.map((s) => (
          <a key={s.url} href={s.url}>
            {s.name}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </article>
  );
}
