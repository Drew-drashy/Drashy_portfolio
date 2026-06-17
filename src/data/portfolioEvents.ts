import type { Tag } from "@/data/projects";

export const PROJECT_FILTER_EVENT = "portfolio:set-project-filter";

export type ProjectFilter = Tag | "All";

export type ProjectFilterDetail = {
  tag: ProjectFilter;
  openProject?: string;
};

export function emitProjectFilter(detail: ProjectFilterDetail) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<ProjectFilterDetail>(PROJECT_FILTER_EVENT, {
      detail,
    })
  );
}
