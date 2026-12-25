import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useI18n } from "./router-C0Rzh3kQ.mjs";
import { P as Plus } from "../_libs/lucide-react.mjs";
const steps = [
  { title: { fr: "On écoute", ar: "نستمع" }, text: { fr: "Vous expliquez comment vous travaillez et ce qui vous freine.", ar: "تشرحون طريقة عملكم وما يعيقكم." } },
  { title: { fr: "On dessine", ar: "نصمّم" }, text: { fr: "Vous voyez les écrans avant que le développement commence.", ar: "ترون الشاشات قبل بدء البرمجة." } },
  { title: { fr: "On construit", ar: "نبني" }, text: { fr: "Vous testez au fur et à mesure et demandez des ajustements.", ar: "تجرّبون تدريجياً وتطلبون التعديلات." } },
  { title: { fr: "On met en service", ar: "نُشغّل" }, text: { fr: "Vos équipes sont formées et le site ou l’outil est en ligne.", ar: "ندرّب فرقكم ويصبح الموقع أو النظام جاهزاً." } }
];
const questions = [
  { q: { fr: "Combien coûte un projet ?", ar: "كم يكلّف المشروع؟" }, a: { fr: "Cela dépend du périmètre. Après un premier échange, vous recevez une proposition écrite avec ce qui est inclus et ce qui ne l’est pas.", ar: "يعتمد على حجم العمل. بعد أول لقاء تتلقون عرضاً مكتوباً يوضّح ما يشمله وما لا يشمله." } },
  { q: { fr: "Combien de temps faut-il ?", ar: "كم يستغرق الإنجاز؟" }, a: { fr: "Un site vitrine est plus rapide qu’un outil de gestion. Le calendrier figure dans la proposition.", ar: "الموقع التعريفي أسرع من نظام التسيير. الجدول الزمني مذكور في العرض." } },
  { q: { fr: "J’utilise Excel. Faut-il tout changer ?", ar: "أستعمل إكسل، هل يجب تغيير كل شيء؟" }, a: { fr: "Non. On peut commencer par le fichier qui vous pose le plus de problèmes et reprendre ses données.", ar: "لا. يمكن البدء بالملف الأكثر إزعاجاً واسترجاع بياناته." } },
  { q: { fr: "Travaillez-vous hors d’Alger ?", ar: "هل تعملون خارج العاصمة؟" }, a: { fr: "Oui, les échanges peuvent se faire à distance partout en Algérie.", ar: "نعم، يمكن التواصل عن بُعد في كل أنحاء الجزائر." } }
];
function Process() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: tr({ fr: "Comment ça se passe", ar: "كيف نعمل" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4", children: steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "border-t-2 border-foreground pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "display mt-2 text-xl", children: tr(step.title) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: tr(step.text) })
    ] }, step.title.fr)) })
  ] });
}
function Faq() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "wrap section grid gap-8 lg:grid-cols-[1fr_2fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: tr({ fr: "Questions fréquentes", ar: "أسئلة شائعة" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border", children: questions.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "group border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium", children: [
        tr(item.q),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-5 shrink-0 text-primary transition-transform group-open:rotate-45" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-2xl pb-5 text-muted-foreground", children: tr(item.a) })
    ] }, item.q.fr)) })
  ] });
}
function CallToAction() {
  const { tr } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "display max-w-xl text-3xl md:text-4xl", children: tr({ fr: "Décrivez-nous votre projet en quelques lignes.", ar: "صِفوا لنا مشروعكم في بضعة أسطر." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "shrink-0 rounded-full bg-card px-7 py-3.5 font-medium text-foreground hover:bg-muted", children: tr({ fr: "Nous écrire", ar: "راسلونا" }) })
  ] }) });
}
export {
  CallToAction as C,
  Faq as F,
  Process as P
};
