import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Braces,
  CodeXml,
  Download,
  FileUser,
  FolderKanban,
  GraduationCap,
  Layers3,
  MapPin,
  ScanLine,
  Trophy,
} from "lucide-react";
import { Eyebrow, Socials, ProjectCard } from "@/components/common";
import { profile, projects } from "@/lib/content";
import { contactEmail } from "@/lib/site";

export default function Overview() {
  return (
    <div className="overview">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <Eyebrow>Engineering portfolio</Eyebrow>
          <h1 id="hero-title">
            Shweta Gore<span>.</span>
          </h1>
          <h2>
            Building. Breaking. <em>Securing.</em>
            <br />
            Engineering what matters.
          </h2>
          <p>
            I’m a Computer Science Engineering student at VIT Pune, a
            cybersecurity enthusiast and a software developer exploring
            blockchain technology.
          </p>
          <div className="actions hero-actions">
            <Link prefetch={false} className="btn primary" href="/projects">
              <FolderKanban size={16} />
              Explore projects
            </Link>
            <a className="btn" href={profile.resume} download>
              <Download size={16} />
              Download resume
            </a>
          </div>
          <Socials email={contactEmail()} />
        </div>
        <div className="portrait-wrap">
          <figure className="portrait-frame">
            <div className="portrait-image">
              <Image
                src="/shweta-gore.jpg"
                alt="Shweta Gore"
                width={768}
                height={768}
                sizes="(max-width: 368px) 125px, (max-width: 511px) 34vw, (max-width: 625px) 174px, (max-width: 990px) 220px, 340px"
                preload
              />
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />
              <span className="availability">
                <i />
                Open to opportunities
              </span>
            </div>
            <figcaption>
              <span>
                <MapPin size={13} />
                Pune, India
              </span>
              <ScanLine size={15} />
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="summary-strip" aria-label="Portfolio at a glance">
        {[
          {
            Icon: FolderKanban,
            value: String(projects.length).padStart(2, "0"),
            label: "Featured projects",
            href: "/projects",
          },
          {
            Icon: Layers3,
            value: "03",
            label: "Core disciplines",
            href: "/about",
          },
          {
            Icon: Trophy,
            value: "02",
            label: "Hackathon awards",
            href: "/achievements",
          },
          {
            Icon: GraduationCap,
            value: "2028",
            label: "Expected graduation",
            href: "/about#education",
          },
        ].map(({ Icon, value, label, href }) => (
          <Link prefetch={false} href={href} key={label}>
            <span className="metric-icon">
              <Icon size={21} strokeWidth={1.65} />
            </span>
            <span>
              <b>{value}</b>
              <small>{label}</small>
            </span>
          </Link>
        ))}
      </section>
      <section className="home-section">
        <div className="section-bar">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2>Featured projects</h2>
          </div>
          <Link prefetch={false} href="/projects" className="text-link">
            View all projects <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 2).map((p) => (
            <ProjectCard project={p} key={p.slug} />
          ))}
        </div>
      </section>
      <section className="home-section more-work">
        <div className="section-bar">
          <div>
            <Eyebrow>Explore the workspace</Eyebrow>
            <h2>Inside the portfolio</h2>
          </div>
        </div>
        <div className="jump-grid">
          {[
            {
              Icon: Braces,
              name: "Technical skills",
              desc: "Explore tools by discipline.",
              href: "/skills",
            },
            {
              Icon: CodeXml,
              name: "Security research",
              desc: "Browse the technical lab notebook.",
              href: "/lab",
            },
            {
              Icon: FileUser,
              name: "Recruiter quick view",
              desc: "Education, work and credentials in one place.",
              href: "/quick-view",
            },
          ].map(({ Icon, name, desc, href }) => (
            <Link prefetch={false} href={href} key={name} className="jump-card">
              <Icon size={21} />
              <h3>{name}</h3>
              <p>{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
