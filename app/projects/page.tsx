import { PageIntro } from "@/components/common";
import { ProjectExplorer } from "@/components/explorers";
export const metadata = {
  title: "Projects",
  description:
    "Explore engineering project case studies, source code and interactive architecture diagrams.",
};
export default function Projects() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Project index"
        title="Featured projects"
        description="Engineering case studies across cybersecurity, AI governance, software, blockchain and cloud infrastructure."
      />
      <ProjectExplorer />
    </div>
  );
}
