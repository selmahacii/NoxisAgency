import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { NeedPicker } from "@/components/site/NeedPicker";
import { ProjectCard } from "@/components/site/ProjectCard";
import { CallToAction, Faq, Process } from "@/components/site/Sections";
import { Showcase } from "@/components/site/Showcase";
import { projects } from "@/content/projects";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Noxis Studio : sites, e-commerce, BTP et ERP sur mesure à Alger" },
      { name: "description", content: "Noxis Studio conçoit à Alger des sites vitrines, des boutiques en ligne, des solutions BTP et des ERP sur mesure." },
    ],
  }),
});

const featured = ["budget-chantier", "planning-materiel", "boutique-mobilier", "boutique-beaute", "epicerie-terroir", "stock-commandes"];

function Home() {
  const { tr } = useI18n();
  return (
    <Layout>
      <section className="wrap pt-14 md:pt-24">
        <h1 className="display max-w-4xl text-4xl sm:text-5xl lg:text-7xl">
          {tr({ fr: "Des sites et des logiciels faits pour votre façon de travailler.", ar: "مواقع وبرمجيات مصمّمة حسب طريقة عملكم." })}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          {tr({ fr: "Noxis Studio est à Alger. Choisissez votre besoin pour voir ce que nous pouvons construire.", ar: "نوكسيس ستوديو في الجزائر العاصمة. اختاروا حاجتكم لتروا ما يمكننا بناؤه." })}
        </p>
        <div className="mt-10 md:mt-14">
          <NeedPicker />
        </div>
      </section>

      <Showcase />

      <section className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">{tr({ fr: "Autres réalisations", ar: "أعمال أخرى" })}</h2>
          <Link to="/work" className="font-medium text-primary underline underline-offset-4">
            {tr({ fr: "Voir toutes les réalisations", ar: "كل الأعمال" })}
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((slug) => (
            <ProjectCard key={slug} project={projects.find((p) => p.slug === slug)!} />
          ))}
        </div>
      </section>

      <Process />
      <Faq />
      <CallToAction />
    </Layout>
  );
}
