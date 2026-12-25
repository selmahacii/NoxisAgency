import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { projects, type Project } from "@/content/projects";
import { serviceById } from "@/content/services";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/work/$slug")({
  component: ProjectPage,
  loader: ({ params }) => {
    if (!projects.some((p) => p.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    return { meta: [{ title: `${project?.title.fr ?? "Projet"} | Noxis Studio` }] };
  },
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = projects.find((p) => p.slug === slug)!;
  return (
    <Layout>
      <ProjectView key={slug} project={project} />
    </Layout>
  );
}

function ProjectView({ project }: { project: Project }) {
  const { tr } = useI18n();
  const [image, setImage] = useState(0);
  const service = serviceById(project.service);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="wrap pt-10">
      <Link to="/work" className="text-primary underline underline-offset-4">
        {tr({ fr: "Tous les projets", ar: "كل المشاريع" })}
      </Link>
      <p className="mt-6 font-medium text-muted-foreground">{tr(service.name)}</p>
      <h1 className="display mt-1 text-3xl sm:text-4xl md:text-6xl">{tr(project.title)}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{tr(project.summary)}</p>

      {project.site && (
        <a href={project.site} target="_blank" rel="noreferrer" className="btn mt-6 inline-block">
          {tr({ fr: "Visiter le site", ar: "زيارة الموقع" })}
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className="btn mt-6 inline-block">
          {tr({ fr: "Voir la démo", ar: "مشاهدة العرض" })}
        </a>
      )}

      <img src={project.images[image]} alt={tr(project.title)} className="appear mt-10 aspect-[16/10] w-full rounded-2xl border border-border object-cover object-top" key={image} />
      <div className="mt-4 flex gap-3 overflow-x-auto p-1">
        {project.images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setImage(i)}
            aria-pressed={i === image}
            aria-label={`${tr({ fr: "Image", ar: "صورة" })} ${i + 1}`}
            className={`w-28 shrink-0 overflow-hidden rounded-lg border-2 md:w-40 ${i === image ? "border-primary" : "border-border"}`}
          >
            <img src={src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{project.site ? tr({ fr: "Captures du site en ligne.", ar: "لقطات من الموقع." }) : tr({ fr: "Visuels d’illustration.", ar: "صور توضيحية." })}</p>

      <div className="mt-14 grid gap-10 lg:grid-cols-3">
        <div className="border-t-2 border-foreground pt-4">
          <h2 className="display text-2xl">{tr({ fr: "Le problème", ar: "المشكلة" })}</h2>
          <p className="mt-3 text-lg">{tr(project.problem)}</p>
        </div>
        {[
          { title: { fr: "La solution", ar: "الحل" }, items: project.features },
          { title: { fr: "Ce que ça apporte", ar: "القيمة المضافة" }, items: project.value },
        ].map((column) => (
          <div key={column.title.fr} className="border-t-2 border-foreground pt-4">
            <h2 className="display text-2xl">{tr(column.title)}</h2>
            <ul className="mt-3 space-y-2">
              {column.items.map((item) => (
                <li key={item.fr} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0" />
                  {tr(item)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Link to="/contact" search={{ service: service.id }} className="btn">
          {tr({ fr: "Je veux un projet de ce type", ar: "أريد مشروعاً مماثلاً" })}
        </Link>
        <Link to="/work/$slug" params={{ slug: next.slug }} className="text-primary underline underline-offset-4">
          {tr({ fr: "Projet suivant : ", ar: "المشروع التالي: " })}
          {tr(next.title)}
        </Link>
      </div>
    </article>
  );
}
