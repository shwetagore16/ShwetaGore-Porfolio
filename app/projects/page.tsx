import { PageIntro } from "@/components/common";
import { ProjectExplorer } from "@/components/explorers";
export const metadata = {
  title: "Projects",
  description:
    "Explore four engineering project case studies, verified source code and interactive workflows.",
};
export default function Projects() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Project index"
        title="Featured projects"
        description="Engineering case studies across security, software, blockchain and cloud infrastructure."
      />
      <ProjectExplorer />
    </div>
  );
}
