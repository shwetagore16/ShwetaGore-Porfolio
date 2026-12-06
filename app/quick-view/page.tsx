import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";
import { PageIntro, Socials, Tags } from "@/components/common";
import { achievements, profile, projects, skills } from "@/lib/content";
import { contactEmail } from "@/lib/site";
export const metadata = {
  title: "Recruiter quick view",
  description:
    "A concise overview of Shweta Gore’s education, engineering projects, skills and achievements.",
};
export default function QuickView() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Recruiter quick view"
        title="Shweta Gore"
        description="Computer Science Engineering student · VIT Pune · Class of 2028"
      />
      <div className="actions quick-actions">
        <a className="btn primary" href={profile.resume} download>
          <Download size={16} />
          Download resume (PDF)
        </a>
        <Socials email={contactEmail()} />
      </div>
      <div className="content-grid">
        <section className="panel">
          <h2>Education</h2>
          <strong>{profile.degree}</strong>
          <p>{profile.specialization}</p>
          <p>
            {profile.institute}
            <br />
            2024–2028
          </p>
        </section>
        <section className="panel">
          <h2>Achievements & leadership</h2>
          <ul className="plain-list">
            {achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.label}</strong> · {a.title}
              </li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2>Featured projects</h2>
          <div className="quick-projects">
            {projects.map((p) => (
              <Link key={p.slug} href={"/projects/" + p.slug}>
                {p.title}
                <ArrowUpRight size={15} />
              </Link>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Technical skills</h2>
          <Tags
            items={[
              ...skills.Programming,
              "React",
              "Node.js",
              "Network security",
              "AWS",
              "Solidity",
            ]}
          />
          <Link className="text-link" href="/skills">
            Full skills explorer <ArrowUpRight size={14} />
          </Link>
        </section>
      </div>
    </div>
  );
}
