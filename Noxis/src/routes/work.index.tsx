import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Motion";
import { ProjectCard } from "@/components/site/ProjectCard";
import { CallToAction } from "@/components/site/Sections";
import { projects } from "@/content/projects";
import { services, type ServiceId } from "@/content/services";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/work/")({
  component: WorkPage,
  validateSearch: (search: Record<string, unknown>): { service?: ServiceId } => {
    const found = services.find((s) => s.id === search.service);
    return found ? { service: found.id } : {};
  },
  head: () => ({
    meta: [
      { title: "Réalisations | Noxis Studio" },
      { name: "description", content: "Sites, boutiques en ligne, outils BTP et de gestion réalisés par Noxis Studio." },
    ],
  }),
});

function WorkPage() {
  const { tr } = useI18n();
  const { service } = Route.useSearch();
  const shown = projects.filter((p) => !service || p.service === service);
  const filters = [{ id: undefined, name: { fr: "Tous", ar: "الكل" } }, ...services];

  return (
    <Layout>
      <section className="wrap pt-14 md:pt-20">
        <h1 className="display text-4xl md:text-6xl">{tr({ fr: "Nos réalisations", ar: "أعمالنا" })}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          {tr({ fr: "Les types de projets que nous avons réalisés, avec le problème résolu à chaque fois. Visuels d’illustration.", ar: "أنواع المشاريع التي أنجزناها مع المشكلة التي حلّها كل مشروع. صور توضيحية." })}
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Link
              key={filter.id ?? "all"}
              to="/work"
              search={filter.id ? { service: filter.id } : {}}
              resetScroll={false}
              aria-current={service === filter.id ? "true" : undefined}
              className={`flex h-11 items-center rounded-full border px-5 ${service === filter.id ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground"}`}
            >
              {tr(filter.name)}
            </Link>
          ))}
        </div>
        <Reveal key={service ?? "all"} items className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {shown.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </Reveal>
      </section>
      <CallToAction />
    </Layout>
  );
}
