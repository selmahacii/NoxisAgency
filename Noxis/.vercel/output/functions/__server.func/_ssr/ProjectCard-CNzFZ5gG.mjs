import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useI18n, a as serviceById } from "./router-C0Rzh3kQ.mjs";
function ProjectCard({ project }) {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/work/$slug", params: { slug: project.slug }, className: "group block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
export {
  ProjectCard as P
};
