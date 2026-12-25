import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Motion";
import { CallToAction, Process } from "@/components/site/Sections";
import { services } from "@/content/services";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services | Noxis Studio" },
      { name: "description", content: "Site vitrine, e-commerce, solution BTP et ERP sur mesure : ce que chaque service comprend." },
    ],
  }),
});

function ServicesPage() {
  const { tr } = useI18n();
  return (
    <Layout>
      <section className="wrap pt-14 md:pt-20">
        <h1 className="display max-w-3xl text-4xl md:text-6xl">
          {tr({ fr: "Quatre services, chacun pour un besoin précis.", ar: "أربع خدمات، لكل واحدة حاجة محددة." })}
        </h1>
      </section>

      {services.map((service) => (
        <section key={service.id} id={service.id} className="wrap section scroll-mt-24">
          <Reveal className="grid items-center gap-8 rounded-[2rem] border border-border bg-card p-6 md:p-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-medium text-primary">{tr(service.need)}</p>
            <h2 className="h2 mt-2">{tr(service.name)}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{tr(service.summary)}</p>
            <ul className="mt-6 space-y-2">
              {service.includes.map((line) => (
                <li key={line.fr} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  {tr(line)}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <span className="font-medium">{tr({ fr: "Pour : ", ar: "موجّه إلى: " })}</span>
              {tr(service.forWho)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" search={{ service: service.id }} className="btn">
                {tr({ fr: "Parler de mon projet", ar: "تحدّثوا معنا عن مشروعكم" })}
              </Link>
              <Link to="/work" search={{ service: service.id }} className="btn-ghost">
                {tr({ fr: "Voir les projets", ar: "عرض المشاريع" })}
              </Link>
            </div>
          </div>
          <img src={service.image} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-2xl border border-border object-cover object-top" />
          </Reveal>
        </section>
      ))}

      <Process />
      <CallToAction />
    </Layout>
  );
}
