import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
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
    <section className="wrap section">
      <h2 className="h2">{tr({ fr: "Comment ça se passe", ar: "كيف نعمل" })}</h2>
      <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title.fr} className="border-t-2 border-foreground pt-4">
            <span className="text-primary font-bold">{i + 1}</span>
            <h3 className="display mt-2 text-xl">{tr(step.title)}</h3>
            <p className="mt-2 text-muted-foreground">{tr(step.text)}</p>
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
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
        <h2 className="display max-w-xl text-3xl md:text-4xl">
          {tr({ fr: "Décrivez-nous votre projet en quelques lignes.", ar: "صِفوا لنا مشروعكم في بضعة أسطر." })}
        </h2>
        <Link to="/contact" className="shrink-0 rounded-full bg-card px-7 py-3.5 font-medium text-foreground hover:bg-muted">
          {tr({ fr: "Nous écrire", ar: "راسلونا" })}
        </Link>
      </div>
    </section>
  );
}
