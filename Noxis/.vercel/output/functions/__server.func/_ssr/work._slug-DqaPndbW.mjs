import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { L as Layout } from "./Layout-fH-TuaKl.mjs";
import { c as Route, p as projects, u as useI18n, a as serviceById } from "./router-Bfga5bar.mjs";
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
function ProjectPage() {
  const {
    slug
  } = Route.useParams();
  const project = projects.find((p) => p.slug === slug);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectView, { project }, slug) });
}
function ProjectView({
  project
}) {
  const {
    tr
  } = useI18n();
  const [image, setImage] = reactExports.useState(0);
  const service = serviceById(project.service);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "wrap pt-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", className: "text-primary underline underline-offset-4", children: tr({
      fr: "Tous les projets",
      ar: "كل المشاريع"
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 font-medium text-muted-foreground", children: tr(service.name) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display mt-1 text-3xl sm:text-4xl md:text-6xl", children: tr(project.title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-lg text-muted-foreground", children: tr(project.summary) }),
    project.site && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: project.site, target: "_blank", rel: "noreferrer", className: "btn mt-6 inline-block", children: tr({
      fr: "Visiter le site",
      ar: "زيارة الموقع"
    }) }),
    project.demo && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: project.demo, target: "_blank", rel: "noreferrer", className: "btn mt-6 inline-block", children: tr({
      fr: "Voir la démo",
      ar: "مشاهدة العرض"
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: project.images[image], alt: tr(project.title), className: "appear mt-10 aspect-[16/10] w-full rounded-2xl border border-border object-cover object-top" }, image),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex gap-3 overflow-x-auto p-1", children: project.images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setImage(i), "aria-pressed": i === image, "aria-label": `${tr({
      fr: "Image",
      ar: "صورة"
    })} ${i + 1}`, className: `w-28 shrink-0 overflow-hidden rounded-lg border-2 md:w-40 ${i === image ? "border-primary" : "border-border"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", className: "aspect-[16/10] w-full object-cover object-top" }) }, src)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: project.site ? tr({
      fr: "Captures du site en ligne.",
      ar: "لقطات من الموقع."
    }) : tr({
      fr: "Visuels d’illustration.",
      ar: "صور توضيحية."
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid gap-10 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t-2 border-foreground pt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "display text-2xl", children: tr({
          fr: "Le problème",
          ar: "المشكلة"
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-lg", children: tr(project.problem) })
      ] }),
      [{
        title: {
          fr: "La solution",
          ar: "الحل"
        },
        items: project.features
      }, {
        title: {
          fr: "Ce que ça apporte",
          ar: "القيمة المضافة"
        },
        items: project.value
      }].map((column) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t-2 border-foreground pt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "display text-2xl", children: tr(column.title) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-2", children: column.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-1 size-4 shrink-0" }),
          tr(item)
        ] }, item.fr)) })
      ] }, column.title.fr))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", search: {
        service: service.id
      }, className: "btn", children: tr({
        fr: "Je veux un projet de ce type",
        ar: "أريد مشروعاً مماثلاً"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/work/$slug", params: {
        slug: next.slug
      }, className: "text-primary underline underline-offset-4", children: [
        tr({
          fr: "Projet suivant : ",
          ar: "المشروع التالي: "
        }),
        tr(next.title)
      ] })
    ] })
  ] });
}
export {
  ProjectPage as component
};
