import { asset } from "@/lib/config";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import DashboardMockup from "./DashboardMockup";
import MyWalletMockup from "./MyWalletMockup";
import styles from "./ProjectCover.module.css";

export default function ProjectCover({
  project,
  compact,
  priority,
}: {
  project: Project;
  compact?: boolean;
  priority?: boolean;
}) {
  if (project.dashboard) return <DashboardMockup project={project} compact={compact} />;
  const mockup = project.coverMockup;
  if (mockup) {
    // A still render of the device mockup (scripts/render-mockups.mjs), so it stays sharp on every screen.
    const eager = priority ?? !compact;
    return (
      <Image
        src={asset(mockup.src)}
        alt={`${project.title} on desktop and phone`}
        width={mockup.width}
        height={mockup.height}
        sizes={compact ? "(max-width: 720px) calc(100vw - 96px), 384px" : "(max-width: 720px) calc(100vw - 96px), 584px"}
        className={compact ? styles.compact : styles.mockup}
        style={compact ? undefined : { width: mockup.width }}
        fetchPriority={eager ? "high" : undefined}
        loading={eager ? "eager" : undefined}
      />
    );
  }
  return <MyWalletMockup palette={project.palette} coverImage={project.coverImage} compact={compact} priority={priority} />;
}
