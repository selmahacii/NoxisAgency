import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { L as Layout } from "./Layout-B5bF-SHR.mjs";
import { P as ProjectCard } from "./ProjectCard-c5W9iyUZ.mjs";
import { C as CallToAction } from "./Sections-CLbLh_hJ.mjs";
import { useI18n, Route$1, projects, services } from "./router-dPS2ESRD.mjs";
import "../_runtime.mjs";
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", children: shown.map((project) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project }, project.slug)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CallToAction, {})
  ] });
}
export {
  WorkPage as component
};
