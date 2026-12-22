import { Link } from "@tanstack/react-router";
import { projects } from "@/content/projects";
import { serviceById } from "@/content/services";
import { useI18n } from "@/lib/i18n";

const highlights = ["suivi-chantier", "materiaux-en-ligne", "residences"];

/** Trois réalisations racontées par le problème résolu. */
export function Showcase() {
  const { tr } = useI18n();
  return (
    <section className="wrap section">
      <h2 className="h2">{tr({ fr: "Des problèmes concrets, résolus", ar: "مشاكل حقيقية وحلولها" })}</h2>
      <div className="mt-12 space-y-16 md:space-y-24">
        {highlights.map((slug, i) => {
          const project = projects.find((p) => p.slug === slug)!;
          return (
            <article key={slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <Link
                to="/work/$slug"
                params={{ slug }}
                tabIndex={-1}
                aria-hidden="true"
                className={`block overflow-hidden rounded-2xl border border-border lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
              >
                <img src={project.images[0]} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              </Link>
              <div className="lg:col-span-5">
                <p className="text-muted-foreground">{tr(serviceById(project.service).name)}</p>
                <h3 className="display mt-1 text-2xl md:text-3xl">{tr(project.title)}</h3>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="font-bold">{tr({ fr: "Le problème", ar: "المشكلة" })}</dt>
                    <dd>{tr(project.problem)}</dd>
                  </div>
                  <div>
                    <dt className="font-bold">{tr({ fr: "Ce que ça apporte", ar: "القيمة المضافة" })}</dt>
                    <dd>{project.value.map((v) => tr(v)).join(tr({ fr: ". ", ar: ". " }))}.</dd>
                  </div>
                </dl>
                <Link to="/work/$slug" params={{ slug }} className="btn-ghost mt-6">
                  {tr({ fr: "Voir le projet", ar: "عرض المشروع" })}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
