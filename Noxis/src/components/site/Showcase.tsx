import { useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Motion";
import { projects } from "@/content/projects";
import { serviceById } from "@/content/services";
import { useI18n } from "@/lib/i18n";

const picked = ["el-huyam", "az-confort", "rouage", "assise", "teinte", "rivage", "cadence", "suivi-chantier", "materiaux-en-ligne", "residences"];

/** Liste de réalisations : au survol, l'aperçu suit le pointeur. */
export function Showcase() {
  const { tr } = useI18n();
  const list = picked.map((slug) => projects.find((p) => p.slug === slug)!);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  /** `jump` place l'aperçu directement sous le pointeur, sans le faire glisser depuis un coin. */
  const place = (e: PointerEvent<HTMLElement>, jump = false) => {
    const box = e.currentTarget.closest("ul")!.getBoundingClientRect();
    const px = e.clientX - box.left;
    const py = e.clientY - box.top;
    x.set(px);
    y.set(py);
    if (jump) {
      sx.jump(px);
      sy.jump(py);
    }
  };

  return (
    <section className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="h2">{tr({ fr: "Réalisations choisies", ar: "أعمال مختارة" })}</h2>
        <Link to="/work" className="btn-ghost">{tr({ fr: "Tout voir", ar: "عرض الكل" })}</Link>
      </div>
      <Reveal>
        <ul className="relative mt-10 border-t border-border" onPointerMove={(e) => place(e)} onPointerLeave={() => setActive(null)}>
          {list.map((project, i) => (
            <li key={project.slug} className="border-b border-border">
              <Link
                to="/work/$slug"
                params={{ slug: project.slug }}
                onPointerEnter={(e) => {
                  place(e, active === null);
                  setActive(i);
                }}
                onFocus={() => setActive(null)}
                className="row-link group"
              >
                <img src={project.images[0]} alt="" loading="lazy" className="aspect-[16/10] w-24 rounded-lg object-cover lg:hidden" />
                <span className="min-w-0 flex-1">
                  <span className="display block text-xl sm:text-3xl lg:text-5xl">{tr(project.title)}</span>
                  <span className="mt-1 block text-muted-foreground">{tr(serviceById(project.service).name)}</span>
                </span>
                <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
              </Link>
            </li>
          ))}
          <motion.li aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block">
            <motion.div
              animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.7 : 1, rotate: active === null ? -6 : 0 }}
              className="h-64 w-[25.6rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-muted shadow-2xl"
              initial={false}
            >
              <div className="transition-transform duration-500" style={{ transform: `translateY(${-(active ?? 0) * 16}rem)` }}>
                {list.map((p) => (
                  <img key={p.slug} src={p.images[0]} alt="" className="h-64 w-full object-cover" />
                ))}
              </div>
            </motion.div>
          </motion.li>
        </ul>
      </Reveal>
    </section>
  );
}
