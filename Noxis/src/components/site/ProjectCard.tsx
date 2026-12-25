import { Link } from "@tanstack/react-router";
import type { Project } from "@/content/projects";
import { serviceById } from "@/content/services";
import { useI18n } from "@/lib/i18n";

export function ProjectCard({ project }: { project: Project }) {
  const { tr } = useI18n();
  return (
    <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
      <div className="overflow-hidden rounded-3xl bg-muted transition-[transform,box-shadow] duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
        <img
          src={project.images[0]}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{tr(serviceById(project.service).name)}</p>
      <h3 className="display text-xl group-hover:underline">{tr(project.title)}</h3>
      <p className="mt-1">{tr(project.summary)}</p>
    </Link>
  );
}
