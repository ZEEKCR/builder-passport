type ProjectLinkFields = {
  repoUrl: string | null;
  demoUrl: string | null;
  videoUrl: string | null;
  slidesUrl: string | null;
};

/** Links del proyecto (repositorio, demo, video y diapositivas). Solo muestra los que existen. */
export function ProjectLinks({ project }: { project: ProjectLinkFields }) {
  const links = [
    { href: project.repoUrl, label: "Repositorio" },
    { href: project.demoUrl, label: "Demo" },
    { href: project.videoUrl, label: "Video" },
    { href: project.slidesUrl, label: "Diapositivas" },
  ].filter((link): link is { href: string; label: string } =>
    Boolean(link.href),
  );

  if (links.length === 0) return null;
  return (
    <div className="stack">
      {links.map((link) => (
        <a key={link.label} href={link.href} rel="noreferrer noopener">
          {link.label}
        </a>
      ))}
    </div>
  );
}
