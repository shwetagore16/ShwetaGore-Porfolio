import { Flag, Trophy } from "lucide-react";
import { PageIntro } from "@/components/common";
import { achievements, profile } from "@/lib/content";
export const metadata = {
  title: "Achievements & leadership",
  description:
    "Hackathon awards, student leadership and technical learning at VIT Pune.",
};
export default function Achievements() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Experience"
        title="Achievements & leadership"
        description="Competition results, campus responsibilities and learning beyond the classroom."
      />
      <div className="timeline">
        {achievements.map((a, i) => (
          <article className="timeline-item" key={a.title}>
            <span className="time-icon">
              {i < 2 ? <Trophy size={19} /> : <Flag size={19} />}
            </span>
            <div className="panel">
              <div className="eyebrow">
                {a.label}
                {a.year && " / " + a.year}
              </div>
              <h2>{a.title}</h2>
              <strong>{a.detail}</strong>
              <p>{a.text}</p>
            </div>
          </article>
        ))}
      </div>
      <h2 className="block-title">Events & learning</h2>
      <div className="panel">
        <h3>AWS Future Builders Connect, Pune</h3>
        <p>
          Attended the Pune event as part of my continued learning in cloud
          engineering.
        </p>
        <a className="text-link" href={profile.linkedin}>
          Professional activity on LinkedIn
        </a>
      </div>
    </div>
  );
}
