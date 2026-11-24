import type { Project } from "@/lib/projects";
import DeviceMockup from "./DeviceMockup";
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
  if ((project.coverKind === "devices" || project.coverKind === "laptop") && project.coverImage) {
    return (
      <DeviceMockup
        desktop={project.coverImage}
        phone={project.coverKind === "devices" ? project.coverPhoneImage : undefined}
        phoneStatusBg={project.coverPhoneStatusBg}
        alt={project.title}
        compact={compact}
        priority={priority ?? !compact}
      />
    );
  }
  return <MyWalletMockup palette={project.palette} coverImage={project.coverImage} compact={compact} priority={priority} />;
}
