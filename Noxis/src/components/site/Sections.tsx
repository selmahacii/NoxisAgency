import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n";

const steps = [
  { title: { fr: "On écoute", ar: "نستمع" }, text: { fr: "Vous expliquez comment vous travaillez et ce qui vous freine.", ar: "تشرحون طريقة عملكم وما يعيقكم." } },
  { title: { fr: "On dessine", ar: "نصمّم" }, text: { fr: "Vous voyez les écrans avant que le développement commence.", ar: "ترون الشاشات قبل بدء البرمجة." } },
  { title: { fr: "On construit", ar: "نبني" }, text: { fr: "Vous testez au fur et à mesure et demandez des ajustements.", ar: "تجرّبون تدريجياً وتطلبون التعديلات." } },
  { title: { fr: "On met en service", ar: "نُشغّل" }, text: { fr: "Vos équipes sont formées et le site ou l’outil est en ligne.", ar: "ندرّب فرقكم ويصبح الموقع أو النظام جاهزاً." } },
];

const questions = [
  { q: { fr: "Combien coûte un projet ?", ar: "كم يكلّف المشروع؟" }, a: { fr: "Cela dépend du périmètre. Après un premier échange, vous recevez une proposition écrite avec ce qui est inclus et ce qui ne l’est pas.", ar: "يعتمد على حجم العمل. بعد أول لقاء تتلقون عرضاً مكتوباً يوضّح ما يشمله وما لا يشمله." } },
  { q: { fr: "Combien de temps faut-il ?", ar: "كم يستغرق الإنجاز؟" }, a: { fr: "Un site vitrine est plus rapide qu’un outil de gestion. Le calendrier figure dans la proposition.", ar: "الموقع التعريفي أسرع من نظام التسيير. الجدول الزمني مذكور في العرض." } },
  { q: { fr: "J’utilise Excel. Faut-il tout changer ?", ar: "أستعمل إكسل، هل يجب تغيير كل شيء؟" }, a: { fr: "Non. On peut commencer par le fichier qui vous pose le plus de problèmes et reprendre ses données.", ar: "لا. يمكن البدء بالملف الأكثر إزعاجاً واسترجاع بياناته." } },
  { q: { fr: "Travaillez-vous hors d’Alger ?", ar: "هل تعملون خارج العاصمة؟" }, a: { fr: "Oui, les échanges peuvent se faire à distance partout en Algérie.", ar: "نعم، يمكن التواصل عن بُعد في كل أنحاء الجزائر." } },
];

export function Process() {
  const { tr } = useI18n();
  return (
    <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <h2 className="h2 self-start lg:sticky lg:top-32">{tr({ fr: "Comment ça se passe", ar: "كيف نعمل" })}</h2>
      <ol className="grid gap-6">
        {steps.map((step, i) => (
          <li key={step.title.fr} className="stack-card" style={{ top: `${7 + i * 1.25}rem` }}>
            <span className="display text-6xl opacity-30">{i + 1}</span>
            <h3 className="display mt-6 text-3xl">{tr(step.title)}</h3>
            <p className="mt-2 max-w-md text-lg opacity-75">{tr(step.text)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  const { tr } = useI18n();
  return (
    <section className="wrap section grid gap-8 lg:grid-cols-[1fr_2fr]">
      <h2 className="h2">{tr({ fr: "Questions fréquentes", ar: "أسئلة شائعة" })}</h2>
      <div className="border-t border-border">
        {questions.map((item) => (
          <details key={item.q.fr} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium">
              {tr(item.q)}
              <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-5 text-muted-foreground">{tr(item.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CallToAction() {
  const { tr } = useI18n();
  return (
    <section className="wrap section">
      <Reveal>
        <div className="cta-panel">
          <h2 className="display mx-auto max-w-3xl text-3xl md:text-6xl">
            {tr({ fr: "Décrivez-nous votre projet en quelques lignes.", ar: "صِفوا لنا مشروعكم في بضعة أسطر." })}
          </h2>
          <Link to="/contact" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-card px-8 font-semibold text-foreground transition-transform hover:scale-105">
            {tr({ fr: "Nous écrire", ar: "راسلونا" })}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
