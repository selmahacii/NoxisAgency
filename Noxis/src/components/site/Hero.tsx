import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { animate, scroll } from "motion";
import { Words } from "@/components/site/Motion";
import { projects, type Project } from "@/content/projects";
import { useI18n } from "@/lib/i18n";

function Row({ items, reverse = false }: { items: Project[]; reverse?: boolean }) {
  const { tr } = useI18n();
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 gap-4 pe-4" aria-hidden={copy === 1}>
          {items.map((p) => (
            <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }} tabIndex={copy ? -1 : undefined} className="tile">
              <img src={p.images[0]} alt={tr(p.title)} className="aspect-[16/10] w-full object-cover" />
              <span>{tr(p.title)}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const { tr, lang } = useI18n();
  const wall = useRef<HTMLDivElement>(null);
  const half = Math.ceil(projects.length / 2);

  // Le mur de projets se redresse au fil du défilement.
  useEffect(() => {
    const el = wall.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return scroll(animate(el, { rotateX: [24, 0], scale: [0.92, 1] }, { ease: "linear" }), {
      target: el.parentElement!,
      offset: ["start end", "center center"],
    });
  }, []);

  return (
    <section className="overflow-hidden pt-14 md:pt-20">
      <div className="wrap text-center">
        <h1 key={lang} className="display mx-auto max-w-5xl text-[2.6rem] sm:text-6xl lg:text-[5.5rem]">
          <Words text={tr({ fr: "Des sites et des logiciels à votre façon.", ar: "مواقع وبرمجيات على طريقتكم." })} />
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
          {tr({ fr: "Noxis Studio les dessine et les construit à Alger.", ar: "نوكسيس ستوديو يصمّمها ويبنيها في الجزائر العاصمة." })}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn">{tr({ fr: "Parler de mon projet", ar: "تحدّثوا معنا عن مشروعكم" })}</Link>
          <Link to="/work" className="btn-ghost">{tr({ fr: "Voir les réalisations", ar: "عرض أعمالنا" })}</Link>
        </div>
      </div>
      <div className="mt-12 [perspective:1600px]" dir="ltr">
        <div ref={wall} className="grid origin-top gap-4">
          <Row items={projects.slice(0, half)} />
          <Row items={projects.slice(half)} reverse />
        </div>
      </div>
    </section>
  );
}
