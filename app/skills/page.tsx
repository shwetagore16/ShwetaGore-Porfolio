import { PageIntro } from "@/components/common";
import { SkillExplorer } from "@/components/explorers";
export const metadata = {
  title: "Skills & stack",
  description:
    "Shweta Gore’s programming, security, development, blockchain and cloud technologies.",
};
export default function Skills() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Engineering toolkit"
        title="Skills & stack"
        description="The languages, tools and systems I’m working with across coursework and projects."
      />
      <SkillExplorer />
    </div>
  );
}
