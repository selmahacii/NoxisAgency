import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useI18n } from "./router-Ccz7LFmo.mjs";
import { X, M as Menu, I as Instagram, L as Linkedin } from "../_libs/lucide-react.mjs";
const CONTACT_EMAIL = "selmaahacii@gmail.com";
const CONTACT_WHATSAPP = "213780125700";
const CONTACT_PHONE = "+213 780 12 57 00";
const SOCIAL = {
  instagram: "https://www.instagram.com/noxistudioo",
  tiktok: "https://www.tiktok.com/@noxistudioo",
  linkedin: "https://www.linkedin.com/company/noxisstudio"
};
function contactLinks(subject, fields) {
  const body = Object.entries(fields).filter(([, value]) => value.trim()).map(([label, value]) => `${label} : ${value.trim()}`).join("\n");
  return {
    email: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsapp: `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(`${subject}
${body}`)}`
  };
}
function TikTok({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" }) });
}
const items = [
  { name: "Instagram", href: SOCIAL.instagram, Icon: Instagram },
  { name: "TikTok", href: SOCIAL.tiktok, Icon: TikTok },
  { name: "LinkedIn", href: SOCIAL.linkedin, Icon: Linkedin }
];
function Social({ labels = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: labels ? "flex flex-wrap gap-3" : "flex gap-1", children: items.map(({ name, href, Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href,
      target: "_blank",
      rel: "noreferrer",
      "aria-label": labels ? void 0 : `Noxis Studio ${name}`,
      className: `flex h-11 items-center justify-center gap-2 rounded-full ${labels ? "border border-current px-5" : "w-11 hover:opacity-60"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5" }),
        labels && name
      ]
    }
  ) }, name)) });
}
const logo = "/assets/logo-DF-8sxLR.png";
const nav = [
  { to: "/services", label: { fr: "Services", ar: "خدماتنا" } },
  { to: "/work", label: { fr: "Réalisations", ar: "أعمالنا" } },
  { to: "/contact", label: { fr: "Contact", ar: "اتصل بنا" } }
];
function Layout({ children }) {
  const { lang, setLang, tr } = useI18n();
  const [open, setOpen] = reactExports.useState(false);
  const links = nav.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: item.to,
      onClick: () => setOpen(false),
      className: "py-2 text-muted-foreground hover:text-foreground [&.active]:text-primary [&.active]:font-medium",
      children: tr(item.label)
    },
    item.to
  ));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-3 z-40 mt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap nav-pill", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", onClick: () => setOpen(false), "aria-label": "Noxis Studio", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "Noxis Studio", className: "h-10 w-auto" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-8 md:flex", children: links }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Social, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setLang(lang === "fr" ? "ar" : "fr"),
              lang: lang === "fr" ? "ar" : "fr",
              className: "h-11 rounded-lg px-3 hover:bg-muted",
              children: lang === "fr" ? "العربية" : "Français"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "grid h-11 w-11 place-items-center rounded-lg hover:bg-muted md:hidden",
              "aria-expanded": open,
              "aria-label": "Menu",
              onClick: () => setOpen(!open),
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, {})
            }
          )
        ] })
      ] }),
      open && /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "wrap appear mt-2 flex flex-col rounded-3xl border border-border bg-card px-6 py-3 text-lg shadow-xl md:hidden", children: links })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-24 overflow-hidden rounded-t-[2rem] bg-foreground text-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "display max-w-md text-2xl", children: tr({ fr: "Sites et logiciels sur mesure, conçus à Alger.", ar: "مواقع وبرمجيات حسب الطلب، من الجزائر العاصمة." }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Social, { labels: true }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex flex-col gap-2", children: nav.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: item.to, className: "hover:underline", children: tr(item.label) }, item.to)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${CONTACT_WHATSAPP}`, className: "hover:underline", children: "WhatsApp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:+${CONTACT_WHATSAPP}`, dir: "ltr", className: "self-start hover:underline", children: CONTACT_PHONE }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${CONTACT_EMAIL}`, className: "break-all hover:underline", children: CONTACT_EMAIL })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "aria-hidden": "true", dir: "ltr", className: "wordmark", children: "NOXIS" })
    ] })
  ] });
}
export {
  CONTACT_WHATSAPP as C,
  Layout as L,
  Social as S,
  CONTACT_PHONE as a,
  CONTACT_EMAIL as b,
  contactLinks as c
};
