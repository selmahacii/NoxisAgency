import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Layout } from "./Layout-N3rJ9lwu.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as Process, F as Faq, C as CallToAction, W as Words, R as Reveal } from "./Sections-CFrbwRBN.mjs";
import { u as useI18n, p as projects, a as serviceById, s as services } from "./router-CLfdM4bq.mjs";
import { s as scroll, a as animate, u as useMotionValue, b as useSpring, m as motion } from "../_libs/framer-motion.mjs";
import { A as ArrowUpRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const span = {
  vitrine: "lg:col-span-7",
  ecommerce: "lg:col-span-5 bento-dark",
  btp: "lg:col-span-5",
  erp: "lg:col-span-7 bento-dark"
};
function Bento() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 max-w-2xl", children: tr({ fr: "De quoi avez-vous besoin ?", ar: "ما الذي تحتاجونه؟" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { items: true, className: "mt-10 grid gap-4 lg:grid-cols-12", children: services.map((service) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", search: { service: service.id }, className: `bento group ${span[service.id]}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "display text-2xl md:text-3xl", children: tr(service.need) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "size-7 shrink-0 transition-transform group-hover:rotate-45 rtl:-scale-x-100" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-md opacity-75", children: tr(service.summary) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: service.image, alt: "", loading: "lazy" })
    ] }, service.id)) })
  ] });
}
function Row({ items, reverse = false }) {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `marquee ${reverse ? "marquee-reverse" : ""}`, children: [0, 1].map((copy) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex shrink-0 gap-4 pe-4", "aria-hidden": copy === 1, children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/work/$slug", params: { slug: p.slug }, tabIndex: copy ? -1 : void 0, className: "tile", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.images[0], alt: tr(p.title), className: "aspect-[16/10] w-full object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tr(p.title) })
  ] }, p.slug)) }, copy)) });
}
function Hero() {
  const { tr, lang } = useI18n();
  const wall = reactExports.useRef(null);
  const half = Math.ceil(projects.length / 2);
  reactExports.useEffect(() => {
    const el = wall.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return scroll(animate(el, { rotateX: [24, 0], scale: [0.92, 1] }, { ease: "linear" }), {
      target: el.parentElement,
      offset: ["start end", "center center"]
    });
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "overflow-hidden pt-14 md:pt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display mx-auto max-w-5xl text-[2.6rem] sm:text-6xl lg:text-[5.5rem]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Words, { text: tr({ fr: "Des sites et des logiciels à votre façon.", ar: "مواقع وبرمجيات على طريقتكم." }) }) }, lang),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-lg text-lg text-muted-foreground", children: tr({ fr: "Noxis Studio les dessine et les construit à Alger.", ar: "نوكسيس ستوديو يصمّمها ويبنيها في الجزائر العاصمة." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn", children: tr({ fr: "Parler de mon projet", ar: "تحدّثوا معنا عن مشروعكم" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", className: "btn-ghost", children: tr({ fr: "Voir les réalisations", ar: "عرض أعمالنا" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 [perspective:1600px]", dir: "ltr", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: wall, className: "grid origin-top gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { items: projects.slice(0, half) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { items: projects.slice(half), reverse: true })
    ] }) })
  ] });
}
const picked = ["el-huyam", "az-confort", "rouage", "assise", "teinte", "rivage", "cadence", "suivi-chantier", "materiaux-en-ligne", "residences"];
function Showcase() {
  const { tr } = useI18n();
  const list = picked.map((slug) => projects.find((p) => p.slug === slug));
  const [active, setActive] = reactExports.useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const place = (e, jump = false) => {
    const box = e.currentTarget.closest("ul").getBoundingClientRect();
    const px = e.clientX - box.left;
    const py = e.clientY - box.top;
    x.set(px);
    y.set(py);
    if (jump) {
      sx.jump(px);
      sy.jump(py);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: tr({ fr: "Réalisations choisies", ar: "أعمال مختارة" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", className: "btn-ghost", children: tr({ fr: "Tout voir", ar: "عرض الكل" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "relative mt-10 border-t border-border", onPointerMove: (e) => place(e), onPointerLeave: () => setActive(null), children: [
      list.map((project, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/work/$slug",
          params: { slug: project.slug },
          onPointerEnter: (e) => {
            place(e, active === null);
            setActive(i);
          },
          onFocus: () => setActive(null),
          className: "row-link group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: project.images[0], alt: "", loading: "lazy", className: "aspect-[16/10] w-24 rounded-lg object-cover lg:hidden" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "display block text-xl sm:text-3xl lg:text-5xl", children: tr(project.title) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-muted-foreground", children: tr(serviceById(project.service).name) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "size-7 shrink-0 transition-transform group-hover:rotate-45 rtl:-scale-x-100" })
          ]
        }
      ) }, project.slug)),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { "aria-hidden": "true", style: { x: sx, y: sy }, className: "pointer-events-none absolute top-0 left-0 z-10 hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          animate: { opacity: active === null ? 0 : 1, scale: active === null ? 0.7 : 1, rotate: active === null ? -6 : 0 },
          className: "h-64 w-[25.6rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-muted shadow-2xl",
          initial: false,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "transition-transform duration-500", style: { transform: `translateY(${-(active ?? 0) * 16}rem)` }, children: list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.images[0], alt: "", className: "h-64 w-full object-cover" }, p.slug)) })
        }
      ) })
    ] }) })
  ] });
}
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Showcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bento, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Process, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CallToAction, {})
  ] });
}
export {
  Home as component
};
