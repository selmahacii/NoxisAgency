import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { L as Layout } from "./Layout-B5bF-SHR.mjs";
import { useI18n, projects, serviceById, services } from "./router-dPS2ESRD.mjs";
import { P as ProjectCard } from "./ProjectCard-c5W9iyUZ.mjs";
import { P as Process, F as Faq, C as CallToAction } from "./Sections-CLbLh_hJ.mjs";
import { C as Check } from "../_libs/lucide-react.mjs";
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
function NeedPicker() {
  const { tr } = useI18n();
  const [selected, setSelected] = reactExports.useState("vitrine");
  const service = serviceById(selected);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "mb-4 font-medium", children: tr({ fr: "De quoi avez-vous besoin ?", ar: "ما الذي تحتاجونه؟" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: services.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: "display flex min-h-16 cursor-pointer items-center rounded-xl border border-border bg-card px-5 text-lg transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary md:text-xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "radio",
                name: "need",
                className: "sr-only",
                checked: selected === item.id,
                onChange: () => setSelected(item.id)
              }
            ),
            tr(item.need)
          ]
        },
        item.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "appear overflow-hidden rounded-2xl border border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: service.image, alt: "", className: "aspect-[16/10] w-full object-cover object-top" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 md:p-8", "aria-live": "polite", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "display text-2xl", children: tr(service.name) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: tr(service.summary) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-2", children: service.includes.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-1 size-4 shrink-0 text-primary" }),
          tr(line)
        ] }, line.fr)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", search: { service: service.id }, className: "btn mt-6", children: tr({ fr: "Parler de mon projet", ar: "تحدّثوا معنا عن مشروعكم" }) })
      ] })
    ] }, service.id)
  ] });
}
const highlights = ["suivi-chantier", "materiaux-en-ligne", "residences"];
function Showcase() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: tr({ fr: "Des problèmes concrets, résolus", ar: "مشاكل حقيقية وحلولها" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 space-y-16 md:space-y-24", children: highlights.map((slug, i) => {
      const project = projects.find((p) => p.slug === slug);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "grid items-center gap-8 lg:grid-cols-12 lg:gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/work/$slug",
            params: { slug },
            tabIndex: -1,
            "aria-hidden": "true",
            className: `block overflow-hidden rounded-2xl border border-border lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: project.images[0], alt: "", loading: "lazy", className: "aspect-[16/10] w-full object-cover object-top" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: tr(serviceById(project.service).name) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "display mt-1 text-2xl md:text-3xl", children: tr(project.title) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "mt-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-bold", children: tr({ fr: "Le problème", ar: "المشكلة" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: tr(project.problem) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-bold", children: tr({ fr: "Ce que ça apporte", ar: "القيمة المضافة" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { children: [
                project.value.map((v) => tr(v)).join(tr({ fr: ". ", ar: ". " })),
                "."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work/$slug", params: { slug }, className: "btn-ghost mt-6", children: tr({ fr: "Voir le projet", ar: "عرض المشروع" }) })
        ] })
      ] }, slug);
    }) })
  ] });
}
const featured = ["budget-chantier", "planning-materiel", "boutique-mobilier", "boutique-beaute", "epicerie-terroir", "stock-commandes"];
function Home() {
  const {
    tr
  } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap pt-14 md:pt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display max-w-4xl text-4xl sm:text-5xl lg:text-7xl", children: tr({
        fr: "Des sites et des logiciels faits pour votre façon de travailler.",
        ar: "مواقع وبرمجيات مصمّمة حسب طريقة عملكم."
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-xl text-lg text-muted-foreground", children: tr({
        fr: "Noxis Studio est à Alger. Choisissez votre besoin pour voir ce que nous pouvons construire.",
        ar: "نوكسيس ستوديو في الجزائر العاصمة. اختاروا حاجتكم لتروا ما يمكننا بناؤه."
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 md:mt-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NeedPicker, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Showcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: tr({
          fr: "Autres réalisations",
          ar: "أعمال أخرى"
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/work", className: "font-medium text-primary underline underline-offset-4", children: tr({
          fr: "Voir toutes les réalisations",
          ar: "كل الأعمال"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", children: featured.map((slug) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project: projects.find((p) => p.slug === slug) }, slug)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Process, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CallToAction, {})
  ] });
}
export {
  Home as component
};
