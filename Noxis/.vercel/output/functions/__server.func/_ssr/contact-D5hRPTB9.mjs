import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Layout, C as CONTACT_WHATSAPP, a as CONTACT_PHONE, b as CONTACT_EMAIL, S as Social, c as contactLinks } from "./Layout-B5bF-SHR.mjs";
import { useI18n, Route as Route$3, services } from "./router-dPS2ESRD.mjs";
import "../_runtime.mjs";
import "../_libs/tanstack__react-router.mjs";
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
function SendLinks({ links }) {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "status", className: "rounded-xl bg-accent p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: tr({ fr: "Votre message est prêt. Envoyez-le avec :", ar: "رسالتكم جاهزة. أرسلوها عبر:" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: links.whatsapp, target: "_blank", rel: "noreferrer", className: "btn", children: "WhatsApp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: links.email, className: "btn-ghost", children: "Email" })
    ] })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1.5 block font-medium", children: label }),
    children
  ] });
}
function ContactPage() {
  const {
    tr
  } = useI18n();
  const {
    service
  } = Route$3.useSearch();
  const [links, setLinks] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap grid gap-12 pt-14 md:pt-20 lg:grid-cols-[2fr_3fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "display text-4xl md:text-6xl", children: tr({
        fr: "Parlons de votre projet",
        ar: "لنتحدث عن مشروعكم"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: tr({
        fr: "Quelques lignes suffisent. Vous pouvez aussi nous appeler directement.",
        ar: "تكفي بضعة أسطر. يمكنكم أيضاً الاتصال بنا مباشرة."
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col items-start gap-3 text-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${CONTACT_WHATSAPP}`, className: "text-primary underline underline-offset-4", children: "WhatsApp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:+${CONTACT_WHATSAPP}`, dir: "ltr", className: "text-primary underline underline-offset-4", children: CONTACT_PHONE }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${CONTACT_EMAIL}`, className: "break-all text-primary underline underline-offset-4", children: CONTACT_EMAIL })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 mb-3 font-medium", children: tr({
        fr: "Suivez-nous",
        ar: "تابعونا"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Social, { labels: true })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8", onChange: () => setLinks(null), onSubmit: (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const value = (name) => String(data.get(name) ?? "");
      setLinks(contactLinks("Demande de projet (site Noxis)", {
        Service: services.find((s) => s.id === value("service"))?.name.fr ?? "",
        Nom: value("name"),
        Entreprise: value("company"),
        Téléphone: value("phone"),
        Projet: value("message")
      }));
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: tr({
        fr: "Votre besoin",
        ar: "حاجتكم"
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "service", defaultValue: service ?? "", className: "field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: tr({
          fr: "Je ne sais pas encore",
          ar: "لم أحدد بعد"
        }) }),
        services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: `${tr(s.need)} (${tr(s.name)})` }, s.id))
      ] }, service ?? "") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: tr({
          fr: "Votre nom",
          ar: "الاسم"
        }), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "name", required: true, autoComplete: "name", className: "field" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: tr({
          fr: "Entreprise",
          ar: "المؤسسة"
        }), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "company", autoComplete: "organization", className: "field" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: tr({
        fr: "Téléphone (facultatif)",
        ar: "الهاتف (اختياري)"
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "phone", type: "tel", autoComplete: "tel", dir: "ltr", className: "field" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: tr({
        fr: "Votre projet",
        ar: "مشروعكم"
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", required: true, rows: 5, className: "field" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: tr({
        fr: "Préparer mon message",
        ar: "تحضير الرسالة"
      }) }),
      links && /* @__PURE__ */ jsxRuntimeExports.jsx(SendLinks, { links })
    ] })
  ] }) });
}
export {
  ContactPage as component
};
