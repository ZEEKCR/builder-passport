import type { Project, Role } from "@/types/domain";

export type GalleryViewer = {
  role: Role;
  teamId: string | null;
  closed: boolean;
};

/**
 * Regla de visibilidad de la galería (plan, sección Galería).
 * TODO(backend): reemplazar por `getVisibleProjects()` de José Julián (#25).
 * Esta versión solo filtra los datos de ejemplo en el navegador.
 */
export function getVisibleProjects(projects: Project[], viewer: GalleryViewer | null): Project[] {
  if (!viewer) return [];
  const submitted = projects.filter((project) => project.status === "submitted");
  if (viewer.role === "judge" || viewer.role === "admin" || viewer.closed) {
    return submitted;
  }
  if (!viewer.teamId) return [];
  return submitted.filter((project) => project.team_id === viewer.teamId);
}
