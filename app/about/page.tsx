import { GraduationCap, MapPin } from "lucide-react";
import { PageIntro, Tags } from "@/components/common";
import { profile } from "@/lib/content";
export const metadata = {
  title: "About me",
  description:
    "Shweta Gore’s engineering education, technical interests and career ambitions at VIT Pune.",
};
export default function About() {
  return (
    <div className="page-pad reading">
      <PageIntro
        eyebrow="Profile"
        title="About me"
        description="Computer Science Engineer | Cybersecurity Enthusiast | Software Developer"
      />
      <h2>My engineering journey</h2>
      <p>
        I’m Shweta, a Computer Science Engineering student at VIT Pune. I’m
        interested in what happens after software leaves the editor. How does it
        behave when infrastructure disappears, a sign-in looks unusual, or a
        financial transaction needs to stay private?
      </p>
      <p>
        Those questions run through my projects, from offline log analysis in
        Log Sentinel to checkpoint recovery in ChronoNet. I enjoy tracing a
        problem through the system, understanding its constraints and building
        something that another person can use.
      </p>
      <section id="education" className="education panel">
        <span className="tile-icon">
          <GraduationCap />
        </span>
        <div>
          <div className="eyebrow">Education · 2024–2028</div>
          <h2>{profile.degree}</h2>
          <p>{profile.specialization}</p>
          <strong>{profile.institute}</strong>
          <small>
            <MapPin size={13} />
            Pune, Maharashtra, India
          </small>
        </div>
      </section>
      <h2>Areas of focus</h2>
      <Tags
        items={[
          "Cybersecurity & network security",
          "Secure software development",
          "Ethical hacking & vulnerability assessment",
          "Cloud & DevOps",
          "Blockchain technology",
          "Software engineering & problem-solving",
        ]}
      />
      <h2>Looking ahead</h2>
      <p>
        I’m looking for opportunities to build dependable software, deepen my
        security engineering practice and learn from people who take both
        implementation and review seriously.
      </p>
    </div>
  );
}
