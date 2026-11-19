import type { Project } from "@/lib/projects";
import BoardMockup from "./BoardMockup";
import MyWalletMockup from "./MyWalletMockup";

export default function ProjectCover({ project, compact }: { project: Project; compact?: boolean }) {
  if (project.coverKind === "board") {
    return <BoardMockup palette={project.palette} compact={compact} />;
  }
  return <MyWalletMockup palette={project.palette} coverImage={project.coverImage} compact={compact} />;
}
