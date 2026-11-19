import type { Project } from "@/lib/projects";
import BrowserShot from "./BrowserShot";
import MyWalletMockup from "./MyWalletMockup";

export default function ProjectCover({
  project,
  compact,
  priority,
}: {
  project: Project;
  compact?: boolean;
  priority?: boolean;
}) {
  if (project.coverKind === "browser" && project.coverImage) {
    return (
      <BrowserShot
        src={project.coverImage}
        alt={`${project.title} screenshot`}
        url={project.coverUrl ?? ""}
        compact={compact}
        priority={priority ?? !compact}
      />
    );
  }
  return <MyWalletMockup palette={project.palette} coverImage={project.coverImage} compact={compact} priority={priority} />;
}
