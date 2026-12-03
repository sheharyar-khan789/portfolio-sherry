import type { Project } from "@/lib/data";
import CoverArt from "./CoverArt";
import { BrowserFrame } from "./ui";

export default function ProjectVisual({
  project,
  priority = false,
  sizes,
  className = "",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return project.cover ? (
    <BrowserFrame shot={project.cover} priority={priority} sizes={sizes} className={className} />
  ) : (
    <CoverArt project={project} className={className} />
  );
}
