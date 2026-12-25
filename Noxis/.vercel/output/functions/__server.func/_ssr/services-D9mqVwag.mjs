import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { L as Layout } from "./Layout-D10KssRk.mjs";
import { R as Reveal, P as Process, C as CallToAction } from "./Sections-BM02GFWW.mjs";
import { u as useI18n, s as services } from "./router-Ccz7LFmo.mjs";
import { C as Check } from "../_libs/lucide-react.mjs";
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
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function ServicesPage() {
  const {
    tr
  } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "wrap pt-14 md:pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display max-w-3xl text-4xl md:text-6xl", children: tr({
      fr: "Quatre services, chacun pour un besoin précis.",
      ar: "أربع خدمات، لكل واحدة حاجة محددة."
    }) }) }),
    services.map((service) => /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: service.id, className: "wrap section scroll-mt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "grid items-center gap-8 rounded-[2rem] border border-border bg-card p-6 md:p-10 lg:grid-cols-2 lg:gap-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-primary", children: tr(service.need) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 mt-2", children: tr(service.name) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: tr(service.summary) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-2", children: service.includes.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-1 size-4 shrink-0 text-primary" }),
          tr(line)
        ] }, line.fr)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: tr({
            fr: "Pour : ",
            ar: "موجّه إلى: "
          }) }),
          tr(service.forWho)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", search: {
            service: service.id
          }, className: "btn", children: tr({
            fr: "Parler de mon projet",
            ar: "تحدّثوا معنا عن مشروعكم"
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", search: {
            service: service.id
          }, className: "btn-ghost", children: tr({
            fr: "Voir les projets",
            ar: "عرض المشاريع"
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: service.image, alt: "", loading: "lazy", className: "aspect-[16/10] w-full rounded-2xl border border-border object-cover object-top" })
    ] }) }, service.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Process, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CallToAction, {})
  ] });
}
export {
  ServicesPage as component
};
