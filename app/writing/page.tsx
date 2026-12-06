import { PageIntro } from "@/components/common";
import { WritingExplorer } from "@/components/explorers";
export const metadata = {
  title: "Technical notes",
  description:
    "Search the portfolio’s technical notebook by topic and category.",
};
export default function Writing() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Engineering notebook"
        title="Technical notes"
        description="A space for project insights and learning notes. The first entry is a sample of the article format."
      />
      <WritingExplorer />
    </div>
  );
}
