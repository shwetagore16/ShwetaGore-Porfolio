import { PageIntro } from "@/components/common";
import { LabNotebook } from "@/components/explorers";
export const metadata = {
  title: "Security Research & Technical Lab",
  description:
    "A documented project record and structured templates for defensive security practicals.",
};
export default function Lab() {
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Lab notebook"
        title="Security Research & Technical Lab"
        description="Project evidence, defensive engineering observations and practical notebook templates."
      />
      <LabNotebook />
    </div>
  );
}
