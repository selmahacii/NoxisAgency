import { Link } from "@tanstack/react-router";
import type { Project } from "@/content/projects";
import { serviceById } from "@/content/services";
import { useI18n } from "@/lib/i18n";

export function ConceptTag() {
  const { tr } = useI18n();
  return (
    <span className="rounded-full border border-border px-3 py-0.5 text-sm text-muted-foreground">
      {tr({ fr: "Concept", ar: "تصوّر" })}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { tr } = useI18n();
  return (
    <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
      <div className="overflow-hidden rounded-xl border border-border bg-muted">
        <img
          src={project.images[0]}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="display text-xl group-hover:text-primary">{tr(project.title)}</h3>
        <ConceptTag />
      </div>
      <p className="mt-1 text-muted-foreground">{tr(project.summary)}</p>
      <p className="mt-2 text-sm font-medium">{tr(serviceById(project.service).name)}</p>
    </Link>
  );
}
