import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { L as Layout } from "./Layout-fH-TuaKl.mjs";
import { R as Reveal, C as CallToAction } from "./Sections-tIp1WM8N.mjs";
import { u as useI18n, b as Route$1, p as projects, s as services, a as serviceById } from "./router-Bfga5bar.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function ProjectCard({ project }) {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/work/$slug", params: { slug: project.slug }, className: "group block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl bg-muted transition-[transform,box-shadow] duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: project.images[0],
        alt: "",
        loading: "lazy",
        className: "aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: tr(serviceById(project.service).name) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "display text-xl group-hover:underline", children: tr(project.title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1", children: tr(project.summary) })
  ] });
}
function WorkPage() {
  const {
    tr
  } = useI18n();
  const {
    service
  } = Route$1.useSearch();
  const shown = projects.filter((p) => !service || p.service === service);
  const filters = [{
    id: void 0,
    name: {
      fr: "Tous",
      ar: "الكل"
    }
  }, ...services];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap pt-14 md:pt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display text-4xl md:text-6xl", children: tr({
        fr: "Nos réalisations",
        ar: "أعمالنا"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-xl text-lg text-muted-foreground", children: tr({
        fr: "Les types de projets que nous avons réalisés, avec le problème résolu à chaque fois. Visuels d’illustration.",
        ar: "أنواع المشاريع التي أنجزناها مع المشكلة التي حلّها كل مشروع. صور توضيحية."
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex flex-wrap gap-2", children: filters.map((filter) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", search: filter.id ? {
        service: filter.id
      } : {}, resetScroll: false, "aria-current": service === filter.id ? "true" : void 0, className: `flex h-11 items-center rounded-full border px-5 ${service === filter.id ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground"}`, children: tr(filter.name) }, filter.id ?? "all")) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { items: true, className: "mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2", children: shown.map((project) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project }, project.slug)) }, service ?? "all")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CallToAction, {})
  ] });
}
export {
  WorkPage as component
};
